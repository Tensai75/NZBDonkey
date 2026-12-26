import { parseHTML } from 'linkedom'

import { processHtmlResponse } from '../defaultEngine/functions'
import { registerCookieRule, removeCookieRule, removeCookies, search, setURL } from '../functions'
import { SearchEngine } from '../settings'

import { Settings } from './settings'

import { i18n } from '#i18n'
import { browser, type Browser } from '#imports'
import log from '@/services/logger/debugLogger'
import notifications from '@/services/notifications'
import { NZBObject } from '@/services/nzbfile/nzbObject'
import { FetchOptions, getBaseDomainFromURL } from '@/utils/fetchUtilities'

type EngineWithSettings = SearchEngine & { settings: Settings }

const OPTIONS: FetchOptions = {
  responseType: 'text',
  timeout: 60000,
  credentials: 'include' as RequestCredentials,
}

const originHeadersListener = (
  details: Browser.webRequest.OnBeforeSendHeadersDetails
): Browser.webRequest.BlockingResponse => {
  const requestHeaders = (details.requestHeaders ?? []).filter(
    (header) => !['origin', 'referer'].includes(header.name.toLowerCase())
  )
  requestHeaders.push(
    { name: 'Origin', value: 'https://www.nzbking.com' },
    { name: 'Referer', value: 'https://www.nzbking.com/signin.html' }
  )
  return { requestHeaders }
}

export const testEngine = async (header: string, settings: SearchEngine): Promise<NZBObject> => {
  // Remove any existing NZBKing cookies before testing the engine so login state is clean
  await removeCookies('nzbking.com')
  return getNZB(header, settings)
}

export const getNZB = async (header: string, settings: SearchEngine): Promise<NZBObject> => {
  const engine = settings as EngineWithSettings
  const domain = getBaseDomainFromURL(engine.settings.searchURL)
  if (!(await checkNzbKingCookie())) {
    await nzbkingSignin(engine.settings.username, engine.settings.password)
  }
  await registerCookieRule(domain)
  try {
    const response = await search(header, setURL(OPTIONS, engine.settings.searchURL, header), engine)
    let nzb: NZBObject
    try {
      nzb = await processHtmlResponse(response, engine)
    } catch (e) {
      const error = e instanceof Error ? e : new Error(String(e))
      if (/\b429\b/.test(error.message)) {
        log.error(`Rate limited by NZBKing: ${error.message}`)
        notifications.error(i18n.t('errors.searchEngineRateLimited', [engine.name]))
      }
      throw error
    }
    return nzb
  } finally {
    await removeCookieRule()
  }
}

const nzbkingSignin = async (user: string, password: string): Promise<boolean> => {
  const baseUrl = 'https://www.nzbking.com'
  const signinPageUrl = `${baseUrl}/signin.html`
  const signinApiUrl = `${baseUrl}/signin/`

  // Fetch the sign-in HTML page to extract the CSRF token
  const pageResponse = await fetch(signinPageUrl)
  if (!pageResponse.ok) {
    throw new Error(`Failed to load sign-in page (HTTP ${pageResponse.status})`)
  }
  const htmlText = await pageResponse.text()

  // Parse the HTML to extract the CSRF token
  const { document } = parseHTML(htmlText)
  const csrfInput = document.querySelector('input[name="csrfmiddlewaretoken"]') as HTMLInputElement | null

  if (!csrfInput || !csrfInput.value) {
    throw new Error('Could not find CSRF token in the sign-in page.')
  }
  const csrfToken = csrfInput.value

  // Construct the FormData exactly how the site's script does
  const formData = new FormData()
  formData.append('csrfmiddlewaretoken', csrfToken)
  formData.append('currenturl', '')
  formData.append('user', user)
  formData.append('current-password', password) // Note: name is "current-password" in the HTML

  // Register the origin rules to allow cross-origin requests for NZBKing sign-in
  await registerOriginRules()

  // Perform the POST login request
  // 'credentials: "include"' ensures cookies are accepted and stored by the browser
  let loginResponse: Response
  try {
    loginResponse = await fetch(signinApiUrl, {
      method: 'POST',
      body: formData,
      credentials: 'include',
      headers: {
        'Referer': signinPageUrl,
        'X-Requested-With': 'XMLHttpRequest',
      },
    })
  } finally {
    await clearOriginRules()
  }

  if (!loginResponse.ok) {
    if (loginResponse.status === 429) {
      throw new Error('Too many sign-in attempts. Try again in a minute.')
    }
    throw new Error(`Sign-in request failed (HTTP ${loginResponse.status}).`)
  }

  // Parse the JSON response returned by NZBKing's sign-in script
  const result = await loginResponse.json()

  if (result.status !== 0 && result.status !== 1) {
    if (result.status === 3) {
      throw new Error('Sign-in service unavailable. Please try again later.')
    } else {
      throw new Error('Sign-in failed. Please check username and password.')
    }
  }

  // Check if the cookies were set correctly after sign-in
  if (!(await checkNzbKingCookie())) {
    throw new Error('Sign-in failed: authentication cookie not set.')
  }
  return true
}

const checkNzbKingCookie = async (): Promise<boolean> => {
  const cookies = await browser.cookies.getAll({
    domain: 'nzbking.com',
    ...(import.meta.env.FIREFOX ? { partitionKey: {}, firstPartyDomain: null } : {}),
  } as Parameters<typeof browser.cookies.getAll>[0])
  if (!cookies || cookies.length === 0) {
    return false
  }
  if (!cookies.some((cookie) => cookie.name === '__Host-nzbking')) {
    return false
  }
  return true
}

const registerOriginRules = async (): Promise<void> => {
  if (import.meta.env.FIREFOX) {
    browser.webRequest.onBeforeSendHeaders.addListener(
      originHeadersListener,
      { urls: ['https://www.nzbking.com/signin/*'] },
      ['blocking', 'requestHeaders']
    )
    return
  }

  const ORIGIN_RULE_ID = 10001

  // Clear any pre-existing dynamic session rule with this ID
  await browser.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [ORIGIN_RULE_ID],
  })

  // Create a rule to modify the forbidden headers
  await browser.declarativeNetRequest.updateSessionRules({
    addRules: [
      {
        id: ORIGIN_RULE_ID,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [
            {
              header: 'Origin',
              operation: 'set',
              value: 'https://www.nzbking.com',
            },
            {
              header: 'Referer',
              operation: 'set',
              value: 'https://www.nzbking.com/signin.html',
            },
          ],
        },
        condition: {
          urlFilter: '||nzbking.com/signin/',
          initiatorDomains: [browser.runtime.id], // Only apply to requests originating from this extension
          resourceTypes: ['xmlhttprequest'],
        },
      },
    ],
  })
}

const clearOriginRules = async (): Promise<void> => {
  if (import.meta.env.FIREFOX) {
    browser.webRequest.onBeforeSendHeaders.removeListener(originHeadersListener)
    return
  }

  await browser.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [10001],
  })
}

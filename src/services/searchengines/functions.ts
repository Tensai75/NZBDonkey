import { SearchEngine } from './settings'

import { browser } from '#imports'
import log from '@/services/logger/debugLogger'
import { NZBObject, textToNzbObject } from '@/services/nzbfile/nzbObject'
import { FetchOptions, useFetch } from '@/utils/fetchUtilities'

export const cleanHeader = (header: string, engine: SearchEngine): string => {
  if (engine.settings.removeUnderscore) {
    header = header.replace('_', ' ')
  }
  if (engine.settings.removeHyphen) {
    header = header.replace('-', ' ')
  }
  if (engine.settings.setIntoQuotes) {
    header = `"${header}"`
  }
  return header
}

export const search = async (header: string, options: FetchOptions, engine: SearchEngine): Promise<string> => {
  header = cleanHeader(header, engine)
  log.info(`searching search engine "${engine.name}" for header: ${header}`)
  try {
    const searchOptions = setURL(options, engine.settings.searchURL, header)
    log.info(`Search url is: ${searchOptions.url}`)
    const response = await (await useFetch(searchOptions)).text()
    log.info(`Search engine "${engine.name}" has sent a response`)
    return response
  } catch (e) {
    const error = e instanceof Error ? e : new Error(String(e))
    log.warn(`error while searching on search engine "${engine.name}"`, error)
    throw error
  }
}

export const setURL = (options: FetchOptions, url: string, searchString: string = ''): FetchOptions => {
  url = url.replace(/%s/, searchString)
  return {
    ...options,
    url: url,
  }
}

export const download = async (options: FetchOptions, engine: SearchEngine): Promise<NZBObject> => {
  let nzbTextFile: string
  try {
    nzbTextFile = await (await useFetch(options)).text()
  } catch (e) {
    const error = e instanceof Error ? e : new Error(String(e))
    log.warn(`error while trying to download the NZB file from search engine "${engine.name}"`, error)
    throw error
  }
  let nzbFile: NZBObject
  try {
    nzbFile = textToNzbObject(nzbTextFile)
    log.info(`the response from search engine "${engine.name}" is a valid NZB file`)
    return nzbFile
  } catch {
    log.warn(`the response from search engine "${engine.name}" is not a valid NZB file`)
    throw new Error(`not a valid NZB file`)
  }
}

export const convertToNzbObject = (nzbTextFile: string, engine: SearchEngine): NZBObject => {
  let nzbFile: NZBObject
  try {
    nzbFile = textToNzbObject(nzbTextFile)
    log.info(`the response from search engine "${engine.name}" is a valid NZB file`)
  } catch {
    log.warn(`the response from search engine "${engine.name}" is not a valid NZB file`)
    throw new Error('not a valid NZB file')
  }
  return nzbFile
}

export const registerCookieRule = async (domain: string): Promise<void> => {
  const RULE_ID = 9999 // Arbitrary rule ID

  // Clean up any existing instance of this rule first
  await browser.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [RULE_ID],
  })

  // Retrieve all cookies for the domain from the browser.
  const cookies = await browser.cookies.getAll({ domain: domain })

  // Return early if no cookies exist for the domain.
  if (cookies.length === 0) {
    return Promise.resolve()
  }

  // Format them into a single string: "name1=value1; name2=value2"
  const cookieString = cookies.map((c) => `${c.name}=${c.value}`).join('; ')
  log.info(`registering cookie rule with value: ${cookieString}`)

  // Register the new dynamic rule to inject the Cookie header
  await browser.declarativeNetRequest.updateSessionRules({
    addRules: [
      {
        id: RULE_ID,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [
            {
              header: 'Cookie',
              operation: 'set',
              value: cookieString,
            },
          ],
        },
        condition: {
          urlFilter: '||nzbking.com',
          resourceTypes: ['xmlhttprequest'],
        },
      },
    ],
  })
}

export const removeCookieRule = async (): Promise<void> => {
  await browser.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [9999],
  })
}

export const removeCookies = async (domain: string): Promise<void> => {
  const cookies = await browser.cookies.getAll({
    domain,
    ...(import.meta.env.FIREFOX ? { partitionKey: {}, firstPartyDomain: null } : {}),
  } as Parameters<typeof browser.cookies.getAll>[0])
  log.info(`removing cookies for domain: ${domain}`)
  log.info(`found cookies: ${cookies.map((cookie) => cookie.name).join(', ')}`)
  for (const cookie of cookies) {
    const cookieDomain = cookie.domain.replace(/^\./, '')
    const firstPartyDomain = (cookie as typeof cookie & { firstPartyDomain?: string }).firstPartyDomain
    const removalDetails: Parameters<typeof browser.cookies.remove>[0] & { firstPartyDomain?: string } = {
      url: `${cookie.secure ? 'https' : 'http'}://${cookieDomain}${cookie.path}`,
      name: cookie.name,
      storeId: cookie.storeId,
      partitionKey: cookie.partitionKey,
      ...(firstPartyDomain === undefined ? {} : { firstPartyDomain }),
    }
    await browser.cookies.remove(removalDetails)
  }
  const remainingCookies = await browser.cookies.getAll({
    domain,
    ...(import.meta.env.FIREFOX ? { partitionKey: {}, firstPartyDomain: null } : {}),
  } as Parameters<typeof browser.cookies.getAll>[0])
  log.info(`remaining cookies: ${remainingCookies.map((cookie) => cookie.name).join(', ')}`)
}

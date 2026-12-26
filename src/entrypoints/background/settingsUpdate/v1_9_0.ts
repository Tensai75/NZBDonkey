import {
  getSettings as getSearchEnginesSettings,
  saveSettings as saveSearchEnginesSettings,
} from '@/services/searchengines'

export default async function (): Promise<string | void> {
  await migrateSearchEnginesSettings()
  return 'NZBKing_REMOVED'
}

async function migrateSearchEnginesSettings() {
  // Update search engines settings to remove NZBKing engine if it exists
  const settings = await getSearchEnginesSettings()
  settings.engines = settings.engines.filter((engine) => engine.name !== 'NZBKing')
  await saveSearchEnginesSettings(settings)
}

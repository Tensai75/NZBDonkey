export * as defaultEngine from './defaultEngine'
export * as easyNewsEngine from './easyNewsEngine'
export * as nzbKingEngine from './nzbKingEngine'

export { type Settings as DefaultSearchEngineSettings } from './defaultEngine/settings'
export { type Settings as EasyNewSearchsEngineSettings } from './easyNewsEngine/settings'
export { type Settings as NzbKingEngineSettings } from './nzbKingEngine/settings'

export {
  defaultSettings,
  get as getSettings,
  set as saveSettings,
  use as useSettings,
  watch as watchSettings,
  type EngineType,
  type SearchEngine,
  type Settings,
} from './settings'

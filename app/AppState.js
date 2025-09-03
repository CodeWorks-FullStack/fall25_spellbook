import { EventEmitter } from './utils/EventEmitter.js'
import { createObservableProxy } from './utils/ObservableProxy.js'

class ObservableAppState extends EventEmitter {


  /**@type {{name: string, email: string, id: string} | null} */
  identity = null


  /**@type {import('./models/Example.js').Example[]} */
  examples = []

  /**@type {import('./models/ListSpell.js').ListSpell[]} */
  listSpells = []
  /**@type {import('./models/KnownSpell.js').KnownSpell[]} */
  knownSpells = []

  /**@type {import('./models/ActiveSpell.js').ActiveSpell | null} */
  activeSpell = null


}

export const AppState = createObservableProxy(new ObservableAppState())
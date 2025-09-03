import { AppState } from "../AppState.js"
import { KnownSpell } from "../models/KnownSpell.js"
import { api } from "../utils/Axios.js"

class KnownSpellsService {
  async learnSpell() {
    const response = await api.post('api/spells', AppState.activeSpell)

    console.log('created spell', response.data)
    //                         vvvvvv Converts the POJO into the actual class object
    AppState.knownSpells.push(new KnownSpell(response.data))
    console.log(AppState)

  }

  /**
   * sets the prepared status for a single spell
   * @param {string} spellId 
   * @param {boolean} status 
   * @returns 
   */
  async setPreparedStatus(spellId, status) {
    const spellToPrepare = AppState.knownSpells.find(s => s.id == spellId)
    if (!spellToPrepare) { return } // sanity check was the id a valid id

    spellToPrepare.prepared = status


    // do the api stuff
    const response = await api.put(`api/spells/${spellId}`, spellToPrepare)

    // something wierd about updates is
    // you remove the item from the list
    // and replace it with the updated data
    const spellIndexToRemove = AppState.knownSpells.findIndex(s => s.id == spellId)
    AppState.knownSpells
      .splice(spellIndexToRemove, 1, new KnownSpell(response.data))
    AppState.emit('knownSpells')

  }


  /**
   * removes a single spell by its id
   * @param {string} spellId 
   */
  async deleteSpell(spellId) {
    const response = await api.delete(`api/spells/${spellId}`)
    const spellIndexToRemove = AppState.knownSpells.findIndex(s => s.id == spellId)
    AppState.knownSpells.splice(spellIndexToRemove, 1)

    AppState.emit('knownSpells')


  }

  /**
   * gets the spells based on the logged in user
   */

  async getKnownSpells() {
    const response = await api.get('api/spells')
    console.log('📩 ????', response.data)

    AppState.knownSpells = response.data.map(pojo => new KnownSpell(pojo))


  }
}


export const knownSpellsService = new KnownSpellsService()

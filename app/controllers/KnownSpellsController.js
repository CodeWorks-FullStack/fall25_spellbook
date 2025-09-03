import { AppState } from "../AppState.js";
import { knownSpellsService } from "../services/KnownSpellsService.js";
import { Pop } from "../utils/Pop.js";
import { setHTML } from "../utils/Writer.js";



export class KnownSpellsController {

  constructor() {
    AppState.on('identity', this.getMySpells)
    AppState.on('knownSpells', this.drawKnownSpells)
  }

  async getMySpells() {
    try {
      await knownSpellsService.getKnownSpells()
    } catch (error) {
      Pop.error(error)
    }
  }


  async learnSpell() {
    try {
      await knownSpellsService.learnSpell()
    } catch (error) {
      Pop.error(error)
    }
  }



  drawKnownSpells() {

    let template = ''

    AppState.knownSpells.forEach(spell => template += spell.KnownSpellTemplate)

    setHTML('known-spells', template)

    const preparedSpells = AppState.knownSpells.filter(s => s.prepared)

    setHTML('known-spells-count', `
      ${preparedSpells.length} Prepared - Total Known ${AppState.knownSpells.length} 
      
    `)


  }


  async deleteSpell(spellId) {
    try {
      await knownSpellsService.deleteSpell(spellId)
    } catch (error) {
      Pop.error(error)
    }
  }



  async setPrepareSpellStatus(spellId, status) {
    try {
      await knownSpellsService.setPreparedStatus(spellId, status)
    } catch (error) {
      Pop.error(error)
    }
  }
  // async prepareSpell(spellId) {
  //   try {
  //     await knownSpellsService.setPreparedStatus(spellId, true)
  //   } catch (error) {
  //     Pop.error(error)
  //   }
  // }
  // async unprepareSpell(spellId) {
  //   try {
  //     await knownSpellsService.setPreparedStatus(spellId, false)
  //   } catch (error) {
  //     Pop.error(error)
  //   }
  // }

}

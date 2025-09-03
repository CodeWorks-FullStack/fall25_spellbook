import { AppState } from "../AppState.js";
import { dndService } from "../services/DnDService.js";
import { Pop } from "../utils/Pop.js";


export class ActiveSpellController {

  constructor() {
    AppState.on('activeSpell', this.drawActiveSpell)
  }
  drawActiveSpell() {
    const activeSpellElem = document.getElementById('active-spell')
    if (!activeSpellElem) { return }

    if (!AppState.activeSpell) {
      return activeSpellElem.innerHTML = 'Pick a spell to learn more about'
    }

    activeSpellElem.innerHTML = AppState.activeSpell.ActiveSpellTemplate

  }

  async setActiveSpell(spellIndex) {
    try {
      await dndService.getActiveSpell(spellIndex)
    } catch (error) {
      Pop.error(error)
    }
  }


}

import { AppState } from "../AppState.js";
import { dndService } from "../services/DnDService.js";

export class ListSpellsController {

  constructor() {
    dndService.getSpells()

    AppState.on('listSpells', this.drawListSpells)


  }

  // When can I call this function?
  drawListSpells() {
    const listElem = document.getElementById('list-spells')
    // sanity check dont let my own code fail
    if (!listElem) { return console.error('unable to get elem list-spells') }
    let template = ''
    AppState.listSpells.forEach(ls => template += ls.ListTemplate)
    listElem.innerHTML = template

  }


}

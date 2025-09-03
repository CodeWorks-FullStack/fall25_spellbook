import { ListSpell } from "./ListSpell.js";


export class ActiveSpell extends ListSpell {
  constructor(data) {
    super(data);

    // TODO more stuffs for the active view

    this.description = data.desc?.join('<br/><br/>') || 'Not Identified'


  }


  get ActiveSpellTemplate() {
    return `
    <div class="card sticky-top">
      <div class="card-body">
        <div class="card-title fs-3 fw-bold">
          ${this.name}
        </div>
        <div class="spell-details">
          <i class="mdi mdi-target-variant"></i>
          <p>
            ${this.description}
          </p>
        </div>
        <div class="text-end mt-3">
          <button 
            class="btn btn-dark" 
            type="button" 
            onclick="app.knownSpellsController.learnSpell()"
          >Learn Spell</button>
        </div>
      </div>
    </div>
    `
  }


}

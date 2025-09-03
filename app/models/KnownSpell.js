import { ListSpell } from "./ListSpell.js";

// Inheritance 

export class KnownSpell extends ListSpell {
  constructor(data) {
    // This calls the constructor of the thing I extended
    super(data);
    // going to need the id to keep working with the sandbox api
    // HTTP Requests delete
    // HTTP update == put
    this.id = data.id;
    this.prepared = data.prepared;
  }



  get KnownSpellTemplate() {
    return `<div class="d-flex align-items-center gap-2">
      ${this.CheckboxElement}
      ${this.ListTemplate}
      ${this.deleteButton}
    </div>`
  }



  get CheckboxElement() {
    // The terinary way
    // return `<input type="checkbox" 
    // ${this.prepared
    //     ? 'checked'
    //     : ''} 
    //   onchange="app.knownSpellsController.setPrepareSpellStatus('${this.id}', ${!this.prepared})" />`

    // A more readable terinary
    // return this.prepared 
    //   ? `<input type="checkbox" checked  onchange="app.knownSpellsController.setPrepareSpellStatus('${this.id}', false)">`
    //   : `<input type="checkbox"  onchange="app.knownSpellsController.setPrepareSpellStatus('${this.id}', true)">`

    // long hand
    if (this.prepared) {
      return `<input type="checkbox" checked  onchange="app.knownSpellsController.setPrepareSpellStatus('${this.id}', false)">`
    }
    return `<input type="checkbox" onchange="app.knownSpellsController.setPrepareSpellStatus('${this.id}', true)">`
  }

  get deleteButton() {
    return `
    <button onclick="app.knownSpellsController.deleteSpell('${this.id}')" class="btn btn-outline-danger btn-sm" title="remove spell">
        <i class="mdi mdi-delete"></i> 
    </button>
    `
  }




}

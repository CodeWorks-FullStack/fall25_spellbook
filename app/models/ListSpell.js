export class ListSpell {
  constructor(data) {
    this.name = data.name
    this.level = data.level
    this.index = data.index
  }

  get ListTemplate() {
    return `<div class="my-1 flex-grow-1">
      <button 
        class="btn btn-dark w-100" 
        type="button"
        onclick="app.activeSpellController.setActiveSpell('${this.index}')"

      >${this.name}</button>
    </div>`
  }


}


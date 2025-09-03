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

}

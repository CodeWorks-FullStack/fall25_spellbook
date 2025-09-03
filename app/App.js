import { AuthController } from './Auth/AuthController.js';
import { ActiveSpellController } from './controllers/ActiveSpellController.js';
import { ExampleController } from './controllers/ExampleController.js';
import { KnownSpellsController } from './controllers/KnownSpellsController.js';
import { ListSpellsController } from './controllers/ListSpellsController.js';

class App {

  // ExampleController = new ExampleController() // ☑️ you can remove this - example only
  authController = new AuthController()

  knownSpellsController = new KnownSpellsController()
  listSpellsController = new ListSpellsController()
  activeSpellController = new ActiveSpellController()


}

window['app'] = new App()



import { AuthController } from './Auth/AuthController.js';
import { ExampleController } from './controllers/ExampleController.js';

class App {

  // ExampleController = new ExampleController() // ☑️ you can remove this - example only
  authController = new AuthController()
}

window['app'] = new App()



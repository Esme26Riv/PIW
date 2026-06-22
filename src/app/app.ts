import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importamos el outlet para las rutas

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], 
  template: '<router-outlet></router-outlet>' // Esto carga las rutas automáticamente
})
export class App {
  title = 'mi-formulario-app';
}
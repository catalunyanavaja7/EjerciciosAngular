import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Correu} from './correu/correu';
import {ListaCorreos} from './lista-correos/lista-correos';

@Component({
  imports: [RouterOutlet, Correu, ListaCorreos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true
})
export class App {
  protected readonly title = signal('EjerciciosAngular');
}

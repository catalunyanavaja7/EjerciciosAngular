import {Component} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-correu',
  styleUrl: './correu.css',
  templateUrl: './correu.html',
  standalone: true
})
export class Correu {
  titulo = "Titulo ejercicios Componentes";
  recuento: number

  constructor() {
    this.recuento = this.contarLetras(this.titulo)


  }

  sumarLetras(): void {
    this.titulo = this.titulo + "a"
    this.recuento = this.contarLetras(this.titulo)

  }

  contarLetras(titulo: string): number {
    return titulo.length

  }


}

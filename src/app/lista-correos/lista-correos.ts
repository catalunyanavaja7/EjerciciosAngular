import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lista-correos',
  styleUrl: './lista-correos.css',
  templateUrl: './lista-correos.html',
  standalone: true
})
export class ListaCorreos {
  correos: any[]

  constructor() {
    const correo1 = {
      titulo: "Titulo1",
      cuerpo: "Cuerpo 1, Cuerpo 1, Cuerpo 1, Cuerpo 1, Cuerpo 1, Cuerpo 1, Cuerpo 1, Cuerpo 1",
      emisor: "leonardo.mata@institutvidreres.cat",
      destinatario: "todo dios",
      leido: false
    };
    const correo2 = {
      titulo: "Titulo2",
      cuerpo: "Cuerpo 2, Cuerpo 2, Cuerpo 2, Cuerpo 2, Cuerpo 2, Cuerpo 2, Cuerpo 2, Cuerpo 2",
      emisor: "leonardo.mata@institutvidreres.cat",
      destinatario: "todo dios 2",
      leido: true
    };
    this.correos = []
    this.correos.push(correo1)
    this.correos.push(correo2)
  }

}

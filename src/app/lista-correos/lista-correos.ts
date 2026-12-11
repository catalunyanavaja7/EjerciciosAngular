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
  correoLeido: number = 0;
  correoNoLeido: number = 0;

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

    const correo3 = {
      titulo: "Titulo3",
      cuerpo: "Cuerpo 3, Cuerpo 3, Cuerpo 3, Cuerpo 3, Cuerpo 3, Cuerpo 3, Cuerpo 3",
      emisor: "leonardo.mata@institutvidreres.cat",
      destinatario: "todo dios 3",
      leido: true
    };

    this.correos = []
    this.correos.push(correo1)
    this.correos.push(correo2)
    this.correos.push(correo3)
    this.contarCorreos()

  }

  contarCorreos() {
    this.correoLeido = this.correos.filter(correo => correo.leido).length
    this.correoNoLeido = this.correos.filter(correo => !correo.leido).length
  }

}

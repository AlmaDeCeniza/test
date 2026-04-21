import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; //importar

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet],  //agregar
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {}

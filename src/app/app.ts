import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cambios } from './cambios/cambios';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Cambios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-scrum-deploy');
}

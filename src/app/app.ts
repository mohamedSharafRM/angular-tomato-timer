import { Component, signal } from '@angular/core';
import { TomatoTimer } from "./components/tomato-timer/tomato-timer";

@Component({
  selector: 'app-root',
  imports: [TomatoTimer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tomato-timer');
}

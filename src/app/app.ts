import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Titlecase } from './titlecase/titlecase';
import { Truncate } from './truncate/truncate';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Titlecase,Truncate],
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {
  protected readonly title = signal('pipes');
}

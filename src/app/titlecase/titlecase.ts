
import { Component } from '@angular/core';
import { TitleCasePipe } from '../title-case-pipe';

@Component({
  selector: 'app-titlecase',
  imports: [TitleCasePipe],
  templateUrl: './titlecase.html',
  styleUrl: './titlecase.css',
})
export class Titlecase {
    text = 'angular is a powerful framework for building web applications';

}

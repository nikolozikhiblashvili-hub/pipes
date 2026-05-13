import { Component } from '@angular/core';
import { TruncatePipe } from '../truncate-pipe';

@Component({
  selector: 'app-truncate',
  imports: [TruncatePipe],
  templateUrl: './truncate.html',
  styleUrl: './truncate.css',
})
export class Truncate {
    text = 'Angular is a powerful framework for building web applications';
  
}

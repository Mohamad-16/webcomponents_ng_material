import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatProgressBarModule, ProgressBarMode} from '@angular/material/progress-bar'
import { ThemePalette } from '@angular/material/core';
@Component({
  selector: 'MatProgressbar',
  standalone: true,
  imports: [CommonModule,MatProgressBarModule],
  templateUrl: './MatProgressbar.html',
  styleUrls: ['./MatProgressbar.css']
})
export class MatProgressbarComponent {
  @Input() color: ThemePalette = 'accent';  //primary ||accent||warn
  @Input() mode: ProgressBarMode = 'determinate'; //determinate || indeterminate || buffer || query
  @Input() value = 50;
  @Input() bufferValue = 75;
// @Output() animationEnd :EventEmitter <any> = new EventEmitter()
 

}

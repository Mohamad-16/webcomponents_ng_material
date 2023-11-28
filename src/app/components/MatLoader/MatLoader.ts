import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatProgressSpinnerModule, ProgressSpinnerMode} from '@angular/material/progress-spinner';
import { ThemePalette } from '@angular/material/core';

@Component({
  selector: 'MatLoader',
  standalone: true,
  imports: [CommonModule,MatProgressSpinnerModule],
  templateUrl: './MatLoader.html',
  styleUrls: ['./MatLoader.css']
})
export class MatLoaderComponent {
 @Input() color: ThemePalette ; //primary || accent || warn
 @Input()
  mode!: ProgressSpinnerMode; //determinate, indeterminate, buffer, query, defaults to 'determinate'
 @Input() value :any;  //Value of the progress bar.
 @Input()strokeWidth:any; //Stroke width of the progress spinner.
 @Input() diameter:any;//The diameter of the progress spinner (will set width and height of svg).
}

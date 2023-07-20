import { Component } from '@angular/core';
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
  color: ThemePalette = 'accent'; //primary || accent || warn
  mode: ProgressSpinnerMode = 'indeterminate'; //indeterminate || determinate
  value = 50;
}

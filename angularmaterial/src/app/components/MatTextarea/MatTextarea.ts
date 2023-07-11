import {Component} from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';

/** @title Simple form field */
@Component({
  selector: 'MatTextarea',
  templateUrl: 'MatTextarea.html',
  styleUrls: ['MatTextarea.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule],
})
export class MatTextareaComponent {}

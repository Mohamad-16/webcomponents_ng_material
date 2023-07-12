import {Component} from '@angular/core';
import {NgFor} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';

/**
 * @title Radios with ngModel
 */
@Component({
  selector: 'MatRadio',
  templateUrl: 'MatRadio.html',
  styleUrls: ['MatRadio.css'],
  standalone: true,
  imports: [MatRadioModule, FormsModule, NgFor],
})
export class MatRadioComponent {
  favoriteSeason: string | undefined;
  seasons: string[] = ['Winter', 'Spring', 'Summer', 'Autumn'];
  onRadio(event:any){
console.log(event.target.checked)
  }
}

import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';

/**
 * @title Basic slide-toggles
 */
@Component({
  selector: 'MatToggle',
  templateUrl: 'MatToggle.html',
  standalone: true,
  imports: [MatSlideToggleModule],
})
export class MatToggleComponent {
@Input() color:string ='warn' //primary ||accent||warn
@Output() value:EventEmitter<any> = new EventEmitter()
@Input() toggleText:any ='chcek'
}



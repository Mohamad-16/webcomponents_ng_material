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
@Input() color:string ='primary' //primary ||accent||warn
@Output() onToggleChange:EventEmitter<any> = new EventEmitter()
@Input() toggleText:any =''
isChecked: boolean = false;
onToggle() {
  this.isChecked = !this.isChecked;
  console.log(' this.isChecked', this.isChecked);
  this.onToggleChange.emit(this.isChecked);
}
}



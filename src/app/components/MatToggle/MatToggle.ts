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
@Output() onToggleChange:EventEmitter<any> = new EventEmitter()
@Input() toggleText:any =''
isChecked: boolean = false;
@Input() color! :string //primary ||accent||warn
@Input() checked !: boolean ;
@Input() disableRipple !: boolean
@Input() disabled !: boolean ;
// @Input() hideIcon !: boolean;
@Input() id !: string ;
@Input() labelPosition !: 'before' | 'after'
@Input() name !: string | null ;
@Input() required !: boolean ;
@Output() toggleChange !: EventEmitter<void>
@Output() change!: EventEmitter< any >


onToggle() {
  this.isChecked = !this.isChecked;
  console.log(' this.isChecked', this.isChecked);
  this.onToggleChange.emit(this.isChecked);
}
}



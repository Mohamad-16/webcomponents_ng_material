import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatCheckboxModule} from '@angular/material/checkbox';
@Component({
  selector: 'MatCheckbox',
  standalone: true,
  imports: [CommonModule,MatCheckboxModule],
  templateUrl: './MatCheckbox.html',
  styleUrls: ['./MatCheckbox.css']
})
export class MatCheckboxComponent {
  @Input() disabled:boolean | undefined; // true || false;
@Input() text:string='check';
@Input() checkBoxColor:string ='warn' // primary || accent || warn
@Output() onCheckBoxEmit:EventEmitter<any> = new EventEmitter();
@Input() checked:boolean|undefined; // true || false;
@Input() disableRipple:boolean|undefined; // true || false;
@Input() indeterminate:boolean|undefined; // true || false;
@Input()  labelPosition:any; //after || before
@Input() required:boolean|undefined; // true || false;
checkBoXEvent(event: any) {
  this.onCheckBoxEmit.emit(event);
}
}

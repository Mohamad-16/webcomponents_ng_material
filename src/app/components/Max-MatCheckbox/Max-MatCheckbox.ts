import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
@Component({
  selector: 'Max-MatCheckbox',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule],
  templateUrl: './Max-MatCheckbox.html',
  styleUrls: ['./Max-MatCheckbox.css']
})
export class MatCheckboxComponent {
  @Input() disabled: boolean | undefined; // true || false;
  @Input() text: string = 'Animal';
  @Input() checkBoxColor: string = 'warn' // primary || accent || warn
  @Output() onCheckBoxEmit: EventEmitter<any> = new EventEmitter();
  @Input() checked: boolean | undefined; // true || false;
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() indeterminate: boolean | undefined; // true || false;
  @Input() labelPosition: any; //after || before
  @Input() required: boolean | undefined; // true || false;
  
  /**
   * Checks box event
   * @param event 
   */
  checkBoxEvent(event: any) {
    this.onCheckBoxEmit.emit(event);
  }
}

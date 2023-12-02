import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
@Component({
  selector: 'Max-MatCheckbox',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, MatFormFieldModule],
  templateUrl: './Max-MatCheckbox.html',
  styleUrls: ['./Max-MatCheckbox.css']
})
export class MatCheckboxComponent {
  @Input() direction!: string; // direction : 'row | 'column'
  @Input() alignment!: string; //alignment : 'right | left'
  @Input() inputData: Array<any> = []; //for getting the checkbox data
  @Input() variant: string = 'primary';// primary | secondary | plain
  @Input() disabled: boolean | undefined; // true || false;
  @Input() checked: boolean = false; // true || false;
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() indeterminate: boolean = false; // true || false;
  @Input() required: boolean | undefined; // true || false;
  @Output() onChange: EventEmitter<any> = new EventEmitter();

  /**
   * Directions type of mat checkbox component
   */
  directionsType: IdirectionsType = {
    row: 'row',
    column: 'column',
  };

  /**
   * Alignments type of mat checkbox component
   */
  alignmentsType: IalignmentType = {
    right: 'right',
    left: 'left',
  };

  /**
   * Varients  of mat checkbox component
   */
  variants: Variant = {
    primary: '!text-grey-100 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
    secondary: '!text-hmc-700 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
    plain: '!bg-white text-gray-400 hover:!text-gray-500 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:focus:bg-slate-600 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary_color: '!text-green-300 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
  };

  /**
   * Checks box event
   * @param event 
   */
  checkBoxEvent(event: any) {
    this.onChange.emit(event);
  }
}
interface IdirectionsType {
  [row: string]: string;
  column: string;
}

interface IalignmentType {
  [left: string]: string;
  right: string;
}
interface Variant {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
  secondary_color: string;
}
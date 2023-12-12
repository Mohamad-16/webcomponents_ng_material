import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatRippleModule, ThemePalette } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
/**
 * @title Radios with ngModel
 */
@Component({
  selector: 'Max-MatRadio',
  templateUrl: './Max-MatRadio.html',
  styleUrls: ['./Max-MatRadio.css'],
  standalone: true,
  imports: [MatRadioModule, FormsModule, NgFor, CommonModule, MatFormFieldModule, MatRippleModule],
})
export class MatRadioComponent {
  @Input() direction: string = 'column';
  @Input() inputList: Array<any> = [];
  @Input() disable: boolean = false; //true || false
  @Input() labelPosition !: 'before' | 'after'; //after || before
  @Input() required !: boolean; //true || false
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() variant: string = 'primary'; // primary | secondary | plain 
  @Input() uniqueIdentifier: string = 'radio';
  @Output() onSelect: EventEmitter<any> = new EventEmitter();
  trigger!: HTMLElement;

  /**
   * Variants  of mat radio component
   */
  variants: Variant = {
    primary: '!text-hmc-700 !border !border-hmc-700 focus:!border-2 focus:!border-hmc-200 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary: '!text-gray-700 !border !border-gray-700 focus:!border-2 focus:!border-gray-200 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    plain: '!text-hmc-500 hover:!text-gray-500 focus:!border-2 focus:!border-hmc-200 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary_color: '!text-green-300 !border-transparent focus:!border-2 focus:!border-green-200  dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
  };

  /**
   * Gets radio event
   * @param event 
   */
  getRadioEvent(event: any) {
    this.onSelect.emit(event);
    console.log('Radio Selected', this.onSelect);
  }


}

interface Variant {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
  secondary_color: string;
}

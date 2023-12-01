import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ThemePalette } from '@angular/material/core';
/**
 * @title Radios with ngModel
 */
@Component({
  selector: 'Max-MatRadio',
  templateUrl: 'Max-MatRadio.html',
  styleUrls: ['Max-MatRadio.css'],
  standalone: true,
  imports: [MatRadioModule, FormsModule, NgFor, CommonModule],
})
export class MatRadioComponent{
  @Input() direction: string = 'column';
  @Input() inputList: Array<{ title: string; description: string }> = [];
  @Input() variant: ThemePalette = 'accent' //'primary' | 'accent' | 'warn'
  @Input() disabled !: boolean; //true || false
  @Input() labelPosition !: 'before' | 'after'; //after || before
  @Input() required !: boolean; //true || false
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() items: { value: string, name: string }[] = [];
  @Input() varient: string='primary';
  @Output() onRadioBoxEmit: EventEmitter<any> = new EventEmitter();

  varients: Varient = {
    primary: 'text-grey-100 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary: 'text-hmc-700 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    plain: 'bg-white text-hmc-500 hover:text-gray-500 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary_color: 'text-green-300 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
  };

  /**
   * Gets radio event
   * @param event 
   */
  getRadioEvent(event: any) {
    this.onRadioBoxEmit.emit(event);
    console.log('Radio Selected',this.onRadioBoxEmit);
  }


}

interface Varient {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
  secondary_color: string;
}

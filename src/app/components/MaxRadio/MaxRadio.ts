import { Component, EventEmitter, Input, Output, forwardRef } from '@angular/core';
import { NgFor, CommonModule } from '@angular/common';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatRippleModule, ThemePalette } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
/**
 * @title Radios with ngModel
 */
@Component({
  selector: 'MaxRadio',
  templateUrl: './MaxRadio.html',
  styleUrls: ['./MaxRadio.css'],
  standalone: true,
  imports: [MatRadioModule, FormsModule, NgFor, CommonModule, MatFormFieldModule, MatRippleModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaxRadio),
      multi: true
    }
  ]
})
export class MaxRadio implements ControlValueAccessor {
  @Input() direction: string = 'column';
  @Input() inputList: Array<any> = [];
  @Input() disable: boolean = false; //true || false
  @Input() labelPosition !: 'before' | 'after'; //after || before
  @Input() required !: boolean; //true || false
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() variant: string = 'primary'; // primary | secondary | plain 
  @Input() uniqueIdentifier: string = 'radio';
  @Input() value: any;
  @Output() onSelect: EventEmitter<any> = new EventEmitter();
  @Output() onKeyup = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  trigger!: HTMLElement;
  selectedValue: any;

  onChange: (newValue: Object | string) => void = () => { };
  onTouch: (newValue: Object | string) => void = () => { };


  writeValue(value: any) {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  onKeyupChange(events: any) {
    this.onKeyup.emit(events);
  }

  onBlurChange(events: any) {
    if (this.onTouch) {
      this.onTouch(events)
    }
    this.onBlur.emit(events);
  } 

  onFocusChange(events: any) {
    this.onFocus.emit(events)
  }


  /**
   * Variants  of mat radio component
   */
  variants: Variant = {
    primary: '!text-hmc-700',
  };

  /**
   * Gets radio event
   * @param event 
   */
  getRadioEvent(event: any) {
    this.onChange(event.value);
    this.onSelect.emit(event);
    console.log('Radio Selected', this.onSelect);
  }


}

interface Variant {
  [key: string]: string;
}

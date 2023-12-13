import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
@Component({
  selector: 'MaxCheckbox',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, FormsModule, MatFormFieldModule],
  templateUrl: './MaxCheckbox.html',
  styleUrls: ['./MaxCheckbox.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaxCheckbox),
      multi: true
    }
  ]
})
export class MaxCheckbox implements OnInit, ControlValueAccessor {
  @Input() direction!: string; // direction : 'row | 'column'
  @Input() alignment!: string; //alignment : 'right | left'
  @Input() inputData: Array<any> = []; //for getting the checkbox data
  @Input() variant: string = 'primary';// primary | secondary | plain
  @Input() disable!: boolean; // true || false;
  @Input() checked: boolean = false; // true || false;
  @Input() disableRipple!: boolean; // true || false;
  @Input() indeterminate: boolean = false; // true || false;
  @Input() required!: boolean; // true || false;
  @Output() onKeyup = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  value: any;
  checkboxesState: boolean[] = [];

  onChange: (newValue: Object | string) => void = () => { };
  onTouch: (newValue: Object | string) => void = () => { };

  ngOnInit(): void {
    this.checkboxesState = this.inputData.map((item) => item.checked || false);
  }
  
  /**
   * Directions type of mat checkbox component
   */
  directionsType: IdirectionsType = { row: 'row', column: 'column' };

  /**
   * Alignments type of mat checkbox component
   */
  alignmentsType: IalignmentType = { right: 'right', left: 'left' };

  writeValue(value: any) {
    this.checkboxesState = value;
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
   * Checks box event
   * @param event 
   */
  checkBoxEvent(index: number, event: any) {
    this.checkboxesState[index] = event.checked;
    this.onChange(this.checkboxesState);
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
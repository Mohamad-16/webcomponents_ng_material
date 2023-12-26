import { Component, Input, Output, EventEmitter, OnInit, ViewChild, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ThemePalette } from '@angular/material/core';
/**
 * @title Input with a clear button
 */
@Component({
  selector: 'MaxInputBox',
  templateUrl: './MaxInputBox.html',
  styleUrls: ['./MaxInputBox.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaxInputBox),
      multi: true
    }
  ]
})
export class MaxInputBox implements OnInit, ControlValueAccessor {
  @Input() inputType: string | undefined; // text |  number | email | password -its defines input type
  @Input() label!: string; // It contains a label text
  @Input() labelSize!: string;// defines label size
  @Input() placeHolder!: string; // It contains a placeholder text
  @Input() appearance: any; // It contains the outer border of Inputfield
  @Input() floatLabel: any; // It contains the label will be on field border
  @Input() value: any = '';
  @Input() isRequired!: boolean;
  @Input() minLength!: any;
  @Input() maxLength!: any;
  @Input() readonly: boolean | undefined;
  @Input() leadingIcon: string | undefined; // Added input for leading icon
  @Input() trailingIcon: string | undefined; // Added input for trailing icon
  @Input() hint: string | undefined; // defines hint text
  @Input() closeIcon: string = 'close';// defines the clear icon
  @Input() inputErrorMessage: string | undefined;
  @Input() showPlaceholder!: boolean;
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter();
  @Output() onKeyup = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  @Input() variant: ThemePalette;
  inputName: string = 'inputFieldName';

  onChange: (newValue: Object | string) => void = () => { };
  onTouch: (newValue: Object | string) => void = () => { };

  ngOnInit(): void {
  }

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
    if (this.value === '' && this.isRequired) {
      this.variant = 'warn'; // Set to 'warn' color when the value is empty
    } else {
      this.variant = 'accent'; // Set back to 'accent' color if needed
    }
    if (this.onTouch) {
      this.onTouch(events)
    }
    this.onBlur.emit(events);
  }

  onFocusChange(events: any) {
    this.onFocus.emit(events)
  }

  /**
   * Determines whether value change on
   * @param newValue
   */
  onValueChange(newValue: any) {
    if (newValue === undefined) {
      this.onChange(this.value);
    } else {
      this.onChange(newValue);
      this.value = newValue;
    }
    this.onKeyup.emit(newValue);
  }

  /**
   * Determines whether input click on
   * @param event 
   */
  onInputClick(event: Event) {
    this.showPlaceholder = false;
  }

  /**
   * Determines whether click outside on
   */
  onClickOutside() {
    this.showPlaceholder = true;
  }

  /**
   * Clears search
   */
  clearSearch(event: any) {
    this.value = '';
    this.showPlaceholder = true;
  }

}
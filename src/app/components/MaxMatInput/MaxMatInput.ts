import { Component, Input, Output, EventEmitter, OnInit, ViewChild, forwardRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ThemePalette } from '@angular/material/core';
/**
 * @title Input with a clear button
 */
@Component({
  selector: 'MaxMatInput',
  templateUrl: './MaxMatInput.html',
  styleUrls: ['./MaxMatInput.css'],
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, FormsModule, MatInputModule, NgIf, MatButtonModule, MatIconModule, MatSelectModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaxMatInput),
      multi: true
    }
  ]
})
export class MaxMatInput implements OnInit, ControlValueAccessor {
  @Input() inputType: string | undefined; // text |  number | email | password -its defines input type
  @Input() label!: string; // It contains a label text
  @Input() placeHolder!: string; // It contains a placeholder text
  @Input() helpText!: string; // It contains extra details about onInput
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any; // It contains the label will be on field border
  @Input() showInlineDropdown !: boolean; // inline dropdown boolean  tru | false
  @Input() dropdownData: Array<any> = []; // inline dropdown data
  @Input() value: any = '';
  @Input() isRequired!: boolean;
  @Input() minLength!: any;
  @Input() maxLength!: any;
  @Input() readonly: boolean | undefined;
  @Input() leadingIcon: string | undefined; // Added input for leading icon
  @Input() trailingIcon: string | undefined; // Added input for trailing icon
  @Input() hint: string | undefined; // defines hint text
  @Input() inputErrorMessage: string | undefined;
  @Input() showPlaceholder!: boolean;
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter();
  @Output() onKeyup = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  inputName: string = 'inputFieldName';
  selectedValue!: string;
  onChange: (newValue: Object | string) => void = () => { };
  onTouch: (newValue: Object | string) => void = () => { };

  ngOnInit(): void {
  }

  formFieldColor: ThemePalette = 'accent';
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
    if (this.value === '') {
      this.formFieldColor = 'warn'; // Se t to 'warn' color when the value is empty
    } else {
      this.formFieldColor = 'accent'; // Set back to 'accent' color if needed
    }
    if (this.onTouch) {
      this.onTouch(events)
      console.log('Event',events);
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
    if (this.showInlineDropdown) {
      event.stopPropagation();
    }
    this.showPlaceholder = false;
  }


  // Additional method to handle click on an inline dropdown option
  onSelectOption(option: any) {
    this.value = option;
    this.showInlineDropdown = false;
  }

  /**
   * Determines whether click outside on
   */
  onClickOutside() {
    this.showPlaceholder = true;
    this.showInlineDropdown = false;
  }

  /**
   * Clears search
   */
  clearSearch(event: any) {
    if (this.showInlineDropdown) {
      event.stopPropagation();
    }
    this.value = '';
    this.showPlaceholder = true;
  }

}
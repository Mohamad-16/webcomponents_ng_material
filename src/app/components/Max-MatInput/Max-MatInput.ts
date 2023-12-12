import { Component, Input, Output, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
/**
 * @title Input with a clear button
 */
@Component({
  selector: 'Max-MatInput',
  templateUrl: './Max-MatInput.html',
  styleUrls: ['./Max-MatInput.css'],
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, FormsModule, MatInputModule, NgIf, MatButtonModule, MatIconModule, MatSelectModule],
})
export class MatInputComponent {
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
  inputName: string = 'inputFieldName';
  /**
   * Determines whether value change on
   * @param newValue
   */
  onValueChange(newValue: any) {
    console.log('this.value', newValue);
    this.onClickEmit.emit(newValue);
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
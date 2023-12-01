import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

/**
 * @title Input with a clear button
 */
@Component({
  selector: 'Max-MatInput',
  templateUrl: './Max-MatInput.html',
  styleUrls: ['./Max-MatInput.css'],
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, FormsModule, MatInputModule, NgIf, MatButtonModule, MatIconModule],
})
export class MatInputComponent {
  @Input() inputType: string | undefined; // text |  number | email | password -its defines input type
  @Input() label!: string; // It contains a lable text
  @Input() placeHolder!: string; // It contains a placeholder text
  @Input() helpText!: string; // It contains extra details about onInput
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any;// It contains the label will be on field border
  // @Output() onInput = new EventEmitter();
  @Input() value: any = '';
  @Input() isRequired!: boolean;
  @Input() minLength!: any;
  @Input() maxLength!: any
  @Input() readonly: boolean | undefined;
  @Input() leadingIcon: string | undefined;  // Added input for leading icon
  @Input() trailingIcon: string | undefined;  // Added input for trailing icon
  @Input() hint: string | undefined; //defines hint text
  @Input() inputErrorMessage: string | undefined;
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter();
  onValueChange(newValue: any) {
    console.log('this.value', newValue)
    this.onClickEmit.emit(newValue)
  }
  clearSearch() {
    this.value = '';
  }

}

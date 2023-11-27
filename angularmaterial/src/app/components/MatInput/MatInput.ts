import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

/**
 * @title Input with a clear button
 */
@Component({
  selector: 'MatInput',
  templateUrl: './MatInput.html',
  styleUrls: ['./MatInput.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, NgIf, MatButtonModule, MatIconModule],
})
export class MatInputComponent {


  @Input() inputType: string | undefined; // text |  number | email | password -its defines input type
  @Input() label!: string; // It contains a lable text
  @Input() placeHolder!: string; // It contains a placeholder text
  @Input() helpText!: string; // It contains extra details about onInput
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any;// It contains the label will be on field border
  // @Output() onInput = new EventEmitter();
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter();
  @Input() value: any = '';
  @Input() isRequired: boolean | undefined;
  @Input() minLength!: any;
  @Input() maxLength!: any
  @Input() readonly: boolean | undefined;
  @Input() leadingIcon: string | undefined;  // Added input for leading icon
  @Input() trailingIcon: string | undefined;  // Added input for trailing icon
  @Input() showOverlay: boolean = false; //overlay click
  @Input() showOverlayVisible: boolean | undefined; // overlay visibility 
  @Input() overlayContent: string | undefined;
  onValueChange(newValue: any) {
    console.log('this.value', newValue)
    this.onClickEmit.emit(newValue)
  }
  showOverlayData() {
    this.showOverlay = !this.showOverlay;
    console.log('DATA:', this.showOverlay);

  }
  clearSearch() {
    this.value = '';
    this.showOverlay = false;
  }

}

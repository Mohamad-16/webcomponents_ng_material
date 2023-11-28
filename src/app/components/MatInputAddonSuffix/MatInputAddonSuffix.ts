import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'MatInputAddonSuffix',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, NgIf, MatButtonModule, MatIconModule],

  templateUrl: './MatInputAddonSuffix.html',
  styleUrls: ['./MatInputAddonSuffix.css']
})
export class MatInputAddonSuffixComponent {
  @Input() inputType = "text"; // text |  number | email | password -its defines input type
  @Input() label: string = ''; // It contains a lable text
  @Input() placeHolder: string = ''; // It contains a placeholder text
  @Input() helpText: string = ''; // It contains extra details about onInput
  // @Output() onInput = new EventEmitter();
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter();
  @Input() value: any='';
  @Input() isRequired:boolean | undefined;
  @Input() minLength!: any;
  @Input() maxLength!:any 
  @Input() addonText:any='Addon Text suffix'

  onValueChange(newValue:any) {
    console.log('this.value',newValue)      
      this.onClickEmit.emit(newValue)
    }

}

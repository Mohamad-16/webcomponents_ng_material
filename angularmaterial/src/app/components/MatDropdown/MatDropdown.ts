import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/** @title Simple form field */
@Component({
  selector: 'MatDropdown',
  templateUrl: 'MatDropdown.html',
  styleUrls: ['MatDropdown.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, CommonModule, FormsModule],
})
export class MatDropdownComponent {

  @Input() label: string = ''; // for label name
  @Input() placeHolder: string = ''; // for placeholder value
  @Input() borderColor: string = ''; // border color class
  @Input() dataList: Array<any> = []; // getting datalist array value
  @Input() dataKeyName: string = ''; // border color class
  @Output() onSelectedData: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  dropdownDataList: Array<any> = [];
  isCreated = false;

  onSelect(event: any) {
    this.onSelectedData.emit(event);
    if (event.value == 'Bulk Upload') {
      this.isCreated = true
    }
    else {
      this.isCreated = false;
    }
  }




}

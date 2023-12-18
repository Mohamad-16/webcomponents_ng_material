import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { MatOptionSelectionChange } from '@angular/material/core';

/** @title Simple form field */
@Component({
  selector: 'MatDropdown',
  templateUrl: 'MatDropdown.html',
  styleUrls: ['MatDropdown.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, CommonModule, FormsModule, MatIconModule],
})
export class MatDropdownComponent implements OnInit {


  @Input() label: string = ''; // for label name
  @Input() placeHolder: string = ''; // for placeholder value
  @Input() borderColor: string = ''; // border color class
  @Input() dataList: Array<any> = []; // getting datalist array value
  @Input() dataKeyName: string = ''; // border color class
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any;// It contains the label will be on field border
  @Output() onSelectedData: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  dropdownDataList: Array<any> = [];
  isCreated = false;

  @Input() disableOptionCentering !: boolean  //true | false
  @Input() disableRipple !: boolean
  @Input() disabled: boolean | undefined
  @Input() hideSingleSelectionIndicator !: boolean;
  @Input() multiple !: boolean;
  @Input() panelWidth: any;
  @Input() required !: boolean;
  @Input('aria-label')
  @Input('aria-label') ariaLabel: string = '';
  selectedValue: any ;
  // typeaheadDebounceInterval=3000 //Time to wait in milliseconds after the last keystroke before moving focus to an item.
  // optionSelectionChanges: Observable<MatOptionSelectionChange> | undefined
  ngOnInit(): void {
    // this.optionSelectionChanges?.subscribe((res)=>(
    //  console.log('res',res)
    // ))
  }

  onSelect(event: any) {
    this.onSelectedData.emit(event);
    if (event.value == 'Bulk Upload') {
      this.isCreated = true
    }
    else {
      this.isCreated = false;
    }
  }
  clearSelection(event: any) 
  {
    this.selectedValue = null;
    this.onSelectedData.emit(event);
    event.stopPropagation();
    
  }



}

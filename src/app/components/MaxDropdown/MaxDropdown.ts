import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

/** @title Simple form field */
@Component({
  selector: 'MaxDropdown',
  templateUrl: './MaxDropdown.html',
  styleUrls: ['./MaxDropdown.css'],
})
export class MaxDropdown implements OnInit {


  @Input() label: string = ''; // for label name
  @Input() placeHolder: string = ''; // for placeholder value
  @Input() borderColor: string = ''; // border color class
  @Input() dataList: Array<any> = []; // getting datalist array value
  @Input() dataKeyName: string = ''; // border color class
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() labelSize!: string;// defines label size
  @Input() floatLabel!: any;// It contains the label will be on field border
  @Output() onSelectedData: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  dropdownDataList: Array<any> = [];
  isCreated = false;

  @Input() disableOptionCentering !: boolean  //true | false
  @Input() disableRipple !: boolean
  @Input() disabled: boolean | undefined
  @Input() multiple !: boolean;
  @Input() required !: boolean;
  @Input('aria-label')
  @Input('aria-label') ariaLabel: string = '';
  selectedValue: any;
  // typeaheadDebounceInterval=3000 //Time to wait in milliseconds after the last keystroke before moving focus to an item.
  // optionSelectionChanges: Observable<MatOptionSelectionChange> | undefined
  ngOnInit(): void {
    // this.optionSelectionChanges?.subscribe((res)=>(
    //  console.log('res',res)
    // ))
  }

  /**
   * Determines whether select on
   * @param event 
   */
  onSelect(event: any) {
    this.onSelectedData.emit(event);
    if (event.value == 'Bulk Upload') {
      this.isCreated = true
    }
    else {
      this.isCreated = false;
    }
  }

  /**
   * Clears selection
   * @param event 
   */
  clearSelection(event: any) {
    this.selectedValue = null;
    this.onSelectedData.emit(event);
    event.stopPropagation();
  }
}

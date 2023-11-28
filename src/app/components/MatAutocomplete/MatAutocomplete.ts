import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { NgFor, AsyncPipe } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';



@Component({
  selector: 'MatAutocomplete',
  templateUrl: './MatAutocomplete.html',
  styleUrls: ['./MatAutocomplete.css'],
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    NgFor,
    AsyncPipe,
  ],
})

export class MatAutocompleteComponent implements OnInit {
  @Input() dataList: Array<any> = []; // dataList
  @Input() variant: string = 'primary'; // styling variation
  @Input() labelData: any = 'label'; // input data
  @Input() inputData: any; // label data
  @Output() onEmitSelectedData: EventEmitter<any> = new EventEmitter();
  @ViewChild('inputSearch', { static: false }) inputSearch: ElementRef = {} as ElementRef;
  @ViewChild('dropdown', { static: true }) dropdown: ElementRef = {} as ElementRef;
  @ViewChild('inputBox', { static: true }) inputBox: ElementRef = {} as ElementRef;
  @Input() autoActiveFirstOption: boolean | undefined; //true || false
  @Input() autoSelectActiveOption: boolean | undefined; //true || false
  @Input() hideSingleSelectionIndicator: boolean | undefined; //true || false
  @Input() disableRipple: boolean | undefined; //true || false
  panelWidth="auto"
  // displayWith='displayWithdisplayWith'

  showItems: boolean = false; // Show | Hide Filtered Data
  filteredData: any = []; // Filtered Value
  query: string = ''; // Input Keyvalue
  selectedItem: string = ''; // Selected Item

  ngOnInit(): void {
    this.dataList.forEach((element: any) => {
      if (!this.filteredData.includes(element)) {
        this.filteredData.push(element);
      }
    });
  }

  /**
   * Backdrop click to close dropdown
   * @param event Targe event
   */
  handleClick(event: any) {

  }
  /**
   * Determines whether click on
   * @param event 
   */
  onClick(event: Event): void {
    console.log(event);
    console.log(this.dropdown.nativeElement);
    console.log(this.dropdown.nativeElement[0]);


    if (!this.dropdown.nativeElement.contains(event.target)) {
      this.showItems = false;
    }
  }

  eventData() {
    console.log(1);
    this.filteredData = this.dataList
  }

  /**
   * Setting selected Item
   * @param item selecetd item 
   */
  setSelectedItem(item: any): void {
    this.selectedItem = item.name
    this.onEmitSelectedData.emit(item);
    this.showItems = false;
  }

  /**
   * Search function which will filter the dataList
   * @param event Input Event
   */
  onInputChanges(event: Event): void {
    this.query = (event.target as HTMLInputElement).value;
    this.onEmitSelectedData.emit(this.query);
    this.filteredData =
      this.query === ''
        ? this.dataList
        : this.dataList.filter((element: any) =>
          element.name
            .toLowerCase()
            .replace(/\s+/g, '')
            .includes(this.query.toLowerCase().replace(/\s+/g, ''))
        );
  }


  assignSelectedItems(): void {
    this.showItems = !this.showItems;
  }

  onClickEvent($event: any) {

    // if (this.showItems === false) {
    //   this.showItems = true;
    // }

  }
}

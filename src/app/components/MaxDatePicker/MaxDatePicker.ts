import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import {
  MomentDateAdapter,
  MAT_MOMENT_DATE_ADAPTER_OPTIONS,
} from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE
} from '@angular/material/core';

// Depending on whether rollup is used, moment needs to be imported differently.
// Since Moment.js doesn't have a default export, we normally need to import using the `* as`
// syntax. However, rollup creates a synthetic default module and we thus need to import it using
// the `default as` syntax.
import * as _moment from 'moment';
// tslint:disable-next-line:no-duplicate-imports
import { default as _rollupMoment } from 'moment';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

const moment = _rollupMoment || _moment;

// See the Moment.js docs for the meaning of these formats:
// https://momentjs.com/docs/#/displaying/format/
export const MY_FORMATS = {
  parse: {
    dateInput: 'LL',
  },
  display: {
    dateInput: 'DD MMM YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

/** @title Date range picker comparison ranges */
@Component({
  selector: 'MaxDatePicker',
  templateUrl: './MaxDatePicker.html',
  styleUrls: ['./MaxDatePicker.css'],
  providers: [
    // `MomentDateAdapter` can be automatically provided by importing `MomentDateModule` in your
    // application's root module. We provide it at the component level here, due to limitations of
    // our example generation script.
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    FormsModule,
    MatIconModule,
    CommonModule
  ],
})
export class MaxDatePicker implements OnInit {
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any; // It contains the label will be on field border
  @Input() errorMessage: string = 'Error';// defineserror message
  @Input() label: string = 'Date';// defineserror message
  @Input() closeIcon: string = 'close';// defines the clear icon
  @Input() hint!: string; // defines hint text
  @Input() placeholder!: string;
  @Input() isRequired!: boolean;
  @Output() onSelectedDate: EventEmitter<any> = new EventEmitter<any>();
  @Output() onClick: EventEmitter<any> = new EventEmitter<any>();
  @Input() selectedDate: any;

  ngOnInit(): void {
    // Initialize with current date if not provided
    this.selectedDate = this.selectedDate || moment();
  }

  handleDateChange(): void {
    if (!moment(this.selectedDate, 'DD MMM YYYY', true).isValid()) {
      console.error('Invalid date format. Please enter the date in DD MMM YYYY format.');
      return;
    }

    this.onSelectedDate.emit(this.selectedDate);
  }

  clearInput(event:any): void {
    this.selectedDate = null;
    this.onClick.emit(event);
  }

}

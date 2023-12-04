import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';

const today = new Date();
const month = today.getMonth();
const year = today.getFullYear();

/** @title Date range picker comparison ranges */
@Component({
  selector: 'Max-MatDatePicker',
  templateUrl: 'Max-MatDatePicker.html',
  styleUrls: ['Max-MatDatePicker.css'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class MatDatePickerComponent implements OnInit {
  ngOnInit(): void {
    this.datePicker.valueChanges.subscribe(() => {
      this.handleDate();
    });
  }
  labelText = 'MatDatePicker'
  isSuffix = true
  @Output() onDateEmit: EventEmitter<any> = new EventEmitter();
  datePicker = new FormGroup({
    start: new FormControl(),
    end: new FormControl(),
  });

  handleDate() {
    this.onDateEmit.emit(this.datePicker.value);
  }


}

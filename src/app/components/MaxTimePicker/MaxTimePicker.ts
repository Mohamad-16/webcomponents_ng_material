import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, forwardRef } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import * as dayjs from 'dayjs';
import { MatIconModule } from '@angular/material/icon';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'MaxTimePicker',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatIconModule, MatButtonModule, FormsModule, MatInputModule],
  templateUrl: './MaxTimePicker.html',
  styleUrls: ['./MaxTimePicker.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaxTimePicker),
      multi: true,
    },
  ],
})
export class MaxTimePicker implements ControlValueAccessor {

  @Input() selectedTime: Date | undefined;
  @Input() disabled: boolean = false;
  @Input() isRequired!: boolean;
  @Input() label!: string;
  @Input() hint!: string; // defines hint text
  @Input() errorMessage!: string; // defines error message
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any; // It contains the label will be on field border
  @Output() timeSelected = new EventEmitter<Date>();

  formatTime(date: Date | undefined): string {
    return date ? dayjs(date).format('HH:mm') : '';
  }


  private _value: Date | undefined;

  get value(): Date | undefined {
    return this._value;
  }

  set value(newValue: Date | undefined) {
    this._value = newValue;
    this.onChange(newValue);
    this.onTouch();
  }

  @ViewChild('timeInput') timeInput!: ElementRef<HTMLInputElement>;

  onChange: any = () => { };
  onTouch: any = () => { };

  writeValue(value: Date | undefined): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onTimeChange(event: Event): void {
    const selectedTimeString = (event.target as HTMLInputElement).value;
    const [hours, minutes] = selectedTimeString.split(':').map(Number);
    const selectedTime = dayjs().set('hour', hours).set('minute', minutes).toDate();
    this.value = selectedTime;
    this.timeSelected.emit(selectedTime);
  }

  clearTime(): void {
    this.value = undefined;
    this.timeSelected.emit(undefined);
  }
}

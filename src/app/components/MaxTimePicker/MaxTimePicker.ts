import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild, forwardRef } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ThemePalette } from '@angular/material/core';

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
export class MaxTimePicker implements AfterViewInit, ControlValueAccessor {
  @Input() disabled: boolean = false;
  @Input() isRequired!: boolean;
  @Input() label!: string;
  @Input() hint!: string; // defines hint text
  @Input() errorMessage!: string; // defines error message
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any; // It contains the label will be on field border
  @Input() closeIcon: string = 'close';// defines the clear icon
  @Input() value: any = '';
  @Output() timeSelected = new EventEmitter<Date>();
  @Output() close = new EventEmitter();
  @Output() onKeyup = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  showTimeSelectedSection: boolean = false;
  @ViewChild('timeInput') timeInput!: ElementRef<HTMLInputElement>;
  formFieldColor: ThemePalette = 'accent';
  selectedTime: Date | undefined;
  hour: string = '12';
  minute: string = '00';
  ampm: 'am' | 'pm' = 'am';
  dial: any = [];
  hhmm: 'hh' | 'mm' = 'hh';

  onKeyupChange(events: any) {
    this.onKeyup.emit(events);
  }

  onBlurChange(events: any) {
    if (this.isRequired && !this.selectedTime) {
      this.formFieldColor = 'warn'; // Set to 'warn' color when the value is empty
    } else {
      this.formFieldColor = 'accent'; // Set back to 'accent' color if needed
    }
    console.log('VALUE',this.value);
    
    if (this.onTouched) {
      this.onTouched(events)
    }
    this.onBlur.emit(events);
  }

  onFocusChange(events: any) {
    this.onFocus.emit(events)
  }

  ngAfterViewInit() {
    this.updateInputValue();
  }

  toggleTimeSelectedSection(show: boolean): void {
    this.showTimeSelectedSection = show;
  }

  private date = new Date();
  onChange: (newValue: Object | string) => void = () => { };
  onTouched: (newValue: Object | string) => void = () => { };

  constructor() {
    const j = 84;
    for (let min = 1; min <= 12; min++) {
      const hh = String(min);
      const mm = String('00' + ((min * 5) % 60)).slice(-2);
      const x = 1 + Math.sin(Math.PI * 2 * (min / 12));
      const y = 1 - Math.cos(Math.PI * 2 * (min / 12));
      this.dial.push({ top: j * y + 'px', left: j * x + 'px', hh, mm });
    }
  }

  public writeValue(v: Date) {
    if (v) {
      this.date = v;
      const hh = this.date.getHours();
      const mm = this.date.getMinutes();
      this.ampm = hh < 12 ? 'am' : 'pm';
      this.hour = String(hh % 12 || 12);
      this.minute = String('00' + (mm - (mm % 5))).slice(-2);
      this.updateInputValue();
    }
  }

  public registerOnChange = (fn: any) => (this.onChange = fn);

  public registerOnTouched = (fn: any) => (this.onTouched = fn);

  timeSelectionOrder: string[] = ['hh', 'mm', 'ampm'];
  currentSelectionIndex: number = 0;

  timeChange(value: any): void {
    if (this.hhmm === 'hh') {
      this.hour = value;
    } else if (this.hhmm === 'mm') {
      this.minute = value;
    } else {
      this.ampm = value;
    }
    this.updateInputValue();
  }


  updateInputValue(): void {
    if (this.hour !== undefined && this.minute !== undefined && this.ampm !== undefined) {
      const formattedTime = this.formatTime();
      this.timeInput.nativeElement.value = formattedTime;
    } else {
      this.timeInput.nativeElement.value = '';
    }
  }

  formatTime(): string {
    const hh = +this.hour + (this.ampm === 'pm' ? 12 : 0);
    const formattedTime = `${String(hh).padStart(2, '0')}:${this.minute}`;
    console.log("Time format:", formattedTime);
    return formattedTime;
  }

  rotateHand() {
    const deg = this.hhmm === 'hh' ? +this.hour * 5 : +this.minute;
    return `rotate(${deg * 6}deg)`;
  }

  cancel(): void {
    this.close.emit();
    this.showTimeSelectedSection = false;
  }

  ok(): void {
    let hh = +this.hour + (this.ampm === 'pm' ? 12 : 0);
    if ((this.ampm === 'am' && hh === 12) || hh === 24) {
      hh -= 12;
    }
    const selectedDate = new Date();
    selectedDate.setHours(hh);
    selectedDate.setMinutes(+this.minute);
    this.selectedTime = selectedDate;

    // Notify the change and emit the selected time
    this.onChange(this.selectedTime);
    this.timeSelected.emit(this.selectedTime);

    // Update input value and close
    this.updateInputValue();
    this.close.emit();
    this.showTimeSelectedSection = false;
  }


  stopPropagation(event: Event): void {
    event.stopPropagation();
  }

  clearTime(): void {
    this.selectedTime = undefined;
    this.timeSelected.emit(undefined);
    this.hour = '12';
    this.minute = '00';
    this.ampm = 'pm';
    this.updateInputValue();
  }
}

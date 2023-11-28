import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

/** @title Simple form field */
@Component({
  selector: 'MatTextarea',
  templateUrl: 'MatTextarea.html',
  styleUrls: ['MatTextarea.css'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, ReactiveFormsModule],
})
export class MatTextareaComponent implements OnInit {

  @Input() value: any = ''; // input value for textarea
  @Input() rows: string = '10'; // number of rows for text-area
  @Input() column: string = ''; // number of columns for text-area
  @Input() label: string = ''; // label for text-area
  @Input() placeHolder: string = ''; // placeholder for the text-area
  @Input() control: FormControl = new FormControl(''); // formControl for Textarea
  @Input() appearance!: any; // It contains the outer border of Inputfield
  @Input() floatLabel!: any;// It contains the label will be on field border
  @Output() onEmittedFormControl: EventEmitter<any> = new EventEmitter(); // textarea value to be emitted
  onChange: (newValue: Object | string) => void = () => { };
  @Output() onTextChange: EventEmitter<any> = new EventEmitter();

  ngOnInit(): void {
    this.onEmittedFormControl.emit(this.control);
  }

}

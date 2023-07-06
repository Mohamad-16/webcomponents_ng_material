import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatCheckboxModule} from '@angular/material/checkbox';
@Component({
  selector: 'MatCheckbox',
  standalone: true,
  imports: [CommonModule,MatCheckboxModule],
  templateUrl: './MatCheckbox.html',
  styleUrls: ['./MatCheckbox.css']
})
export class MatCheckboxComponent {
  @Input() isDisabled:boolean = false;
@Input() text:string='check';
@Input() checkBoxColor:string ='warn' // primary || accent || warn
@Output() onCheckBoxEmit:EventEmitter<any> = new EventEmitter();

checkBoXEvent(event: any) {
  this.onCheckBoxEmit.emit(event);
}
}

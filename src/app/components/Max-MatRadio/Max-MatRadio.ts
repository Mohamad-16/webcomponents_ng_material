import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ThemePalette } from '@angular/material/core';
/**
 * @title Radios with ngModel
 */
@Component({
  selector: 'Max-MatRadio',
  templateUrl: 'Max-MatRadio.html',
  styleUrls: ['Max-MatRadio.css'],
  standalone: true,
  imports: [MatRadioModule, FormsModule, NgFor],
})
export class MatRadioComponent{
  @Input() direction: string = 'column';
  @Input() inputList: Array<{ title: string; description: string }> = [];
  @Input() variant: ThemePalette = 'primary' //'primary' | 'accent' | 'warn'
  @Input() disabled !: boolean; //true || false
  @Input() labelPosition !: 'before' | 'after'; //after || before
  @Input() required !: boolean; //true || false
  @Input() disableRipple: boolean | undefined; // true || false;
  @Input() items: { value: string, name: string }[] = [];
  @Input() selectedItem: string = 'email';
  @Output() onRadioBoxEmit: EventEmitter<any> = new EventEmitter();

  /**
   * Gets radio event
   * @param event 
   */
  getRadioEvent(event: any) {
    this.onRadioBoxEmit.emit(event);
    console.log(this.onRadioBoxEmit)
    console.log('Selected', this.selectedItem);
  }


}

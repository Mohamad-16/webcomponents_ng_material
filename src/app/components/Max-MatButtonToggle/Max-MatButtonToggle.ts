import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
export interface ButtonToggleOption {
  value: string;
  label: string;
  disabled: boolean;
  icon: string;
}

@Component({
  selector: 'Max-MatButtonToggle',
  templateUrl: './Max-MatButtonToggle.html',
  styleUrls: ['./Max-MatButtonToggle.css'],
  standalone: true,
  imports: [CommonModule, MatButtonToggleModule, MatIconModule]
})
export class MaxMatButtonToggleComponent {
  @Input() groupName: string = 'defaultGroup';
  @Input() buttons: ButtonToggleOption[] = [];
  @Input() isText!: boolean;// defines text buttons
  @Input() isIcon!: boolean;// defines icon buttons
  @Input() multiple!: boolean;// defines multiple selection
  @Input() disableRipple: boolean = true; //disable the ripple effect
  @Output() buttonClick: EventEmitter<string> = new EventEmitter<string>();

  onButtonClick(value: string): void {
    this.buttonClick.emit(value);
  }
}

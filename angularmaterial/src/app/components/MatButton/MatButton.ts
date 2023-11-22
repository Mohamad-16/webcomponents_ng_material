import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import '@angular/material/button';
import { CommonModule } from '@angular/common';

/**
 * @title Basic buttons
 */
@Component({
  selector: 'MatButton',
  templateUrl: 'MatButton.html',
  styleUrls: ['MatButton.css'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDividerModule, MatIconModule],
})
export class MatButtonComponent {
  // buttonVariant: string = 'basic'; //

  @Input() text: string = "";
  @Input() disabled: boolean = false;
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() type: 'raised' | 'stroked' | 'flat' | 'menu' | 'basic' = 'raised';
  @Input() disableRipple: boolean = true
  @Input() leadingIcon: string | undefined;  // Added input for leading icon
  @Input() trailingIcon: string | undefined;  // Added input for trailing icon
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter(); // for emit the output event


  handleClick(event: any) {
    this.onClickEmit.emit(event);
  }

}

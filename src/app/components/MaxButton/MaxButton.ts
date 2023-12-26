import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * @title Basic buttons
 */
@Component({
  selector: 'MaxButton',
  templateUrl: './MaxButton.html',
  styleUrls: ['./MaxButton.css']
})
export class MaxButton {
  @Input() text: string = "";
  @Input() type: string = "";
  @Input() variant: string = ''; // primary | accent | warn
  @Input() iconLeading: string = '';  // icon before text 
  @Input() iconTrailing: string = '';  // icon after text
  @Input() fontWeight: string = '';
  @Input() disable: boolean = false;
  @Input() disableRipple: boolean = true;// disable the ripple effect
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // for emit the output event

  /**
   * Handles click
   * @param event 
   */
  handleClick(event: any) {
    this.onClick.emit(event);
  }


}

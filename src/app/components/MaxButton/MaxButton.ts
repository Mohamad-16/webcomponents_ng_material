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
  selector: 'MaxButton',
  templateUrl: './MaxButton.html',
  styleUrls: ['./MaxButton.css'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDividerModule, MatIconModule],
})
export class MaxButton {
  @Input() text: string = ""; 
  @Input() type: string = "";// 
  @Input() size: string = 'md'; // xs | sm | md | lg | xl
  @Input() variant: string = 'primary'; // primary | accent | warn
  @Input() iconLeading: string = '';  // icon before text
  @Input() iconTrailing: string = '';  // icon after text
  @Input() fontWeight: string = '';
  @Input() textSize: string = '';
  @Input() disable: boolean = false;
  @Input() isRoundButton: Boolean = false;// it's for button shape rounded {ex. true | false}
  @Input() isFullWidth: Boolean = true;// it's for full width button {ex. true | false}
  @Input() disableRipple: boolean = true;// disable the ripple effect
  @Input() iconColor: string = ''; //icon color
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // for emit the output event


  handleClick(event: any) {
    this.onClick.emit(event);
  }

  /**
   * Sizes  of button component
  */
  sizes: Sizes = {
    xs: '!px-3 !py-1.5 !text-xs',
    sm: '!px-3.5 !py-2 !text-sm',
    md: '!px-4 !py-2 !text-sm',
    lg: '!px-5 !py-2 !text-base',
    xl: '!px-6 !py-3 !text-base'
  };

  /**
   * Prefix icon placement of button component
   */
  prefixIconPlacement: prefixIconPlace = {
    xs: "!-ml-0.5 !mr-2 !h-4 !w-4",
    sm: "!-ml-1 !mr-2 !h-5 !w-5",
    md: "!-ml-1 !mr-3 !h-5 !w-5",
    lg: "!-ml-1 !mr-3 !h-5 !w-5",
    xl: "!-ml-1 !mr-3 !h-5 !w-5",
  };
  /**
   * Suffix icon placement of button component
   */
  suffixIconPlacement: suffixIconPlace = {
    xs: "!ml-2 !-mr-0.5 !h-4 !w-4",
    sm: "!ml-2 !-mr-1 !h-5 !w-5",
    md: "!ml-3 !-mr-1 !h-5 !w-5",
    lg: "!ml-3 !-mr-1 !h-5 !w-5",
    xl: "!ml-3 !-mr-1 !h-5 !w-5",
  };
  /**
   * Icon color of button component
   */
  iconBg: iconBg = {
    primary: '!text-white',
    accent: '!text-gray-800',
    warn: '!text-gray-700'
  };
}

interface Sizes {
  [key: string]: string,
  sm: string,
  xs: string,
  md: string,
  lg: string,
  xl: string
}
interface prefixIconPlace {
  [key: string]: string,
  xs: string,
  sm: string,
  md: string,
  lg: string,
  xl: string
}
interface suffixIconPlace {
  [key: string]: string,
  xs: string,
  sm: string,
  md: string,
  lg: string,
  xl: string
}
interface iconBg {
  [key: string]: string,
  primary: string,
  accent: string,
  warn: string
}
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
  selector: 'Max-MatButton',
  templateUrl: 'Max-MatButton.html',
  styleUrls: ['Max-MatButton.css'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDividerModule, MatIconModule],
})
export class MatButtonComponent {
  @Input() text: string = "";
  @Input() size: string = 'md'; // xs | sm | md | lg | xl
  @Input() variant: string = 'primary'; // primary | secondary | plain
  @Input() iconLeading: string = '';  // icon before text
  @Input() iconTrailing: string = '';  // icon after text
  @Input() fontWeight: string = '';
  @Input() textSize: string = '';
  @Input() disable: boolean = false;
  @Input() isRoundButton: Boolean = false;// it's for button shape rounded {ex. true | false}
  @Input() isFullWidth: Boolean = true;// it's for full width button {ex. true | false}
  @Input() disableRipple: boolean = true;// disable the ripple effect
  @Input() iconColor: string = ''; //icon background color
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // for emit the output event


  handleClick(event: any) {
    this.onClick.emit(event);
  }

  /**
   * Sizes  of button component
  */
  sizes: Sizes = {
    xs: '!px-3 !py-1.5 !text-xs',
    sm: '!px-3.5 !py-2  !text-sm',
    md: '!px-4 !py-2  !text-sm',
    lg: '!px-5 !py-2  !text-base',
    xl: '!px-6 !py-3  !text-base'
  };

  /**
   * Varients  of button component
   */
  variants: Variant = {
    primary: '!bg-mhc-900 !text-white',
    secondary: '!text-gray-800 !border !border-gray-300 !bg-white',
    plain: '!bg-white !border-mhc-900 !border !text-mhc-900',
    secondary_color: '!bg-hmc-100 !text-hmc-700 !border-transparent',
    link_color: '!text-mhc-900 !border-transparent dark:border-transparent !shadow-none',
    link_gray: '!text-gray-900',
    link_lightgray: '!text-gray-700',
    danger: '!text-white !bg-red-700',
    transparent: '!text-gray-900 !border-transparent !dark:border-transparent !shadow-none',
    error: "!text-white !bg-error-600",
    success: "!text-white !bg-success-700"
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
    secondary: '!text-gray-800',
    plain: '!text-gray-700',
    transparent: '!text-gray-700',
    error: "!text-white",
    success: "!text-white"
  };
}

interface Variant {
  [key: string]: string,
  primary: string,
  secondary: string,
  plain: string,
  secondary_color: string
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
  secondary: string,
  plain: string
}
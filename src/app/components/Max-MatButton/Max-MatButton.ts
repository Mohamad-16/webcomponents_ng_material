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
  // buttonVariant: string = 'basic'; //

  @Input() text: string = "";
  @Input() disabled: boolean = false;
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() variant: string = 'primary'; // primary | secondary | plain
  @Input() type: 'raised' | 'stroked' | 'flat' | 'menu' | 'basic' = 'raised';
  @Input() disableRipple: boolean = true
  @Input() leadingIcon: string | undefined;  // Added input for leading icon
  @Input() trailingIcon: string | undefined;  // Added input for trailing icon
  @Input() size: string = 'md'; // xs | sm | md | lg | xl
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter(); // for emit the output event


  handleClick(event: any) {
    this.onClickEmit.emit(event);
  }

  /**
   * Sizes  of hm button component
  */
  sizes: Sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-3.5 py-2  text-sm',
    md: 'px-4 py-2  text-sm',
    lg: 'px-5 py-2  text-base',
    xl: '!px-6 !py-3  !text-base'
  };
  /**
   * Varients  of hm button component
   */
  variants: Variant = {
    primary: '!bg-orbis-900 !text-white',
    secondary: '!text-gray-800 !border !border-gray-300 !bg-white',
    plain: '!bg-white !border-orbis-900 !border !text-orbis-900',
    secondary_color: '!bg-hmc-100 !text-hmc-700 !border-transparent',
    link_color: '!text-orbis-900 !border-transparent dark:border-transparent !shadow-none',
    link_gray: '!text-gray-900',
    link_lightgray: '!text-gray-700',
    danger: '!text-white !bg-red-700',
    transparent: 'text-gray-900 border-transparent dark:border-transparent shadow-none',
    error: "text-white bg-error-600",
    success: "text-white bg-success-700"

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
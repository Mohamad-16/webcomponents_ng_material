import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'Max-MatButtonToggle',
  templateUrl: './Max-MatButtonToggle.html',
  styleUrls: ['./Max-MatButtonToggle.css'],
  standalone: true,
  imports: [CommonModule, MatButtonToggleModule, MatIconModule]
})
export class MaxMatButtonToggleComponent {
  @Input() size: string = ''; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() variant: string = ''; //for the button variation {ex. plain | primary | secondary}
  @Input() iconSize: string = ''; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() iconColor: string = '';// icon color
  @Input() buttonGroupData: Array<any> = [];
  @Input() type: string = '' //false -'text only'|| leading-'text with icon' || only-'icon only'
  @Input() disableRipple: boolean = true; //disable the ripple effect
  @Output() onClick: EventEmitter<any> = new EventEmitter<any>();

  selectedIndex: number | null = null;

  /**
  * Sizes of button group component
  */
  sizes: Sizes = {
    xs: '!px-2 !py-0.5 !text-xs',
    sm: '!px-3 !py-1.5 !text-sm',
    md: '!px-4 !py-2 !text-sm',
    lg: '!px-5 !py-2 !text-base',
    xl: '!px-6 !py-3 !text-base',
  };

  /**
   * Variants of button group component
   */
  variants: Variant = {
    primary: "!bg-hmc-800 !text-white !border !border-hmc-300 hover:!bg-hmc-700 focus:!border-hmc-500 focus:!outline-none focus:!ring-1 focus:!ring-hmc-500",
    secondary: "!bg-hmc-100 !text-hmc-800 !border !border-gray-100 hover:!bg-hmc-300 focus:!border-hmc-500 focus:!outline-none focus:!ring-1 focus:!ring-hmc-500",
    plain: "!bg-gray-100 !text-gray-700 !border !border-gray-300 hover:!bg-gray-50 focus:!border-gray-500 focus:!outline-none focus:!ring-1 focus:!ring-gray-500",
  };

  /**
   * Icon color of button component
   */
  iconBg: iconBg = {
    primary: '!text-white',
    secondary: '!text-gray-800',
    plain: '!text-gray-700',
    transparent: '!text-gray-700',
    error: "!text-red-700",
    success: "!text-white"
  };

  /**
   * Icon sizes of hm icon component
   */
  iconSizes: iconSizes = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    xxl: "text-2xl",
    xxxl: "text-3xl",
    xxxxl: "text-4xl",
    xxxxxl: "text-5xl",
    xxxxxxl: "text-6xl"
  };

  onButtonClick(index: number, item: any) {
    this.selectedIndex = index;
    this.onClick.emit({ index, item });
  }
}

interface Sizes {
  [key: string]: string;
  sm: string;
  xs: string;
  md: string;
  lg: string;
  xl: string;
}
interface Variant {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
}
interface iconBg {
  [key: string]: string,
  primary: string,
  secondary: string,
  plain: string
}
interface iconSizes {
  [key: string]: string;
}
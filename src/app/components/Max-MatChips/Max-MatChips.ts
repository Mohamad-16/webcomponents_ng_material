import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'Max-MatChips',
  templateUrl: './Max-MatChips.html',
  styleUrls: ['./Max-MatChips.css'],
  standalone: true,
  imports: [CommonModule, MatChipsModule, FormsModule, MatIconModule]
})
export class MaxMatChipsComponent {
  @Input() removable: boolean = false;
  @Input() count: string = '';
  @Input() size: string = 'xs'; // it defines Badge size
  @Input() text: any = ''; // it defines Badge Text
  @Input() icon: any = {}; // Icon
  @Input() variant: string = 'primary'; // primary | secondary | plain
  @Input() isNotification: boolean = true; // Notification Icon
  @Input() action: any = {}; // Close Icon
  @Input() border: boolean = false; // Border for Badge
  @Input() image: any = ''; // Border for Badge
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // for emit the output event


  /**
   * Removes chip item 
   * @param event 
   */
  removeChip(event: any): void {
    this.onClick.emit(event);
  }

  /**
   * Sizes  of hm badge
   */
  sizes: sizes = {
    xs: '!h-8 !px-1 !py-1 !text-xs',
    sm: '!h-10 !px-1.5 !py-2 !text-sm',
    base: '!h-12 !px-2 !py-2.5 !text-base'
  };

  /**
   * Icon size of hm badge
   */
  iconSize: iconSize = {
    xs: '!h-3 !w-3',
    sm: '!h-4 !w-4',
    base: '!h-5 !w-5'
  };

  /**
   * Notify sizes of hm badge
   */
  notifySizes: notifySizes = {
    xs: '!h-2 !w-2',
    sm: '!h-2.5 !w-2.5',
    base: '!h-3 !w-3'
  };

  /**
   * Icon variants of hm badge
   */
  iconVariants: iconVariant = {
    primary: '!text-white',
    secondary: '!text-hmc-700',
    plain: '!text-gray-700'
  };

  /**
   * Variants  of hm badge
   */
  variants: variants = {
    primary: '!bg-hmc-600 !text-white dark:!bg-darkhmc-800 dark:!text-darkhmc-300 dark:hover:!bg-darkhmc-900',
    secondary: '!bg-hmc-100 !text-hmc-700 dark:!bg-darkhmc-800 dark:!text-darkhmc-300 dark:hover:!bg-darkhmc-900',
    plain: '!bg-gray-100 !text-gray-700 dark:!bg-darkhmc-800 dark:!text-darkhmc-300 dark:hover:!bg-darkhmc-900',
    lightblue: '!bg-lightblue-50 !text-lightblue-700',
    success: '!bg-success-50 !text-success-700',
    error: '!bg-error-50 !text-error-700',
    warning: '!bg-warning-50 !text-warning-700'
  };

  /**
   * Set borders of hm badge
   */
  setBorders: setBorder = {
    primary: '!border !border-white',
    secondary: '!border !border-hmc-700',
    plain: '!border !border-gray-700',
  };

  /**
   * Notify backgrounds of hm badge
   */
  notifyBackgrounds: notifyBackground = {
    primary: '!bg-white !text-hmc-600',
    secondary: '!bg-hmc-700 !text-white',
    plain: '!bg-gray-300 !text-slate-700',
  };


}

interface sizes {
  [xs: string]: string;
  sm: string;
}

interface iconSize {
  [xs: string]: string;
  sm: string;
}

interface notifySizes {
  [xs: string]: string;
  sm: string;
}

interface iconVariant {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface variants {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface setBorder {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface notifyBackground {
  [primary: string]: string;
  secondary: string;
  plain: string;
}
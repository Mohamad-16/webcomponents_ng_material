import { Component, Input, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

/**
 * @title Menu with icons
 */
@Component({
  selector: 'MaxMenu',
  templateUrl: './MaxMenu.html',
  styleUrls: ['./MaxMenu.css'],
  standalone: true,
  imports: [MatButtonModule, MatMenuModule, MatIconModule, CommonModule],
})
export class MaxMenu {

  isOpen: boolean = false;
  @Input() text: string = 'More Menu';
  @Input() menuIconLead: string = 'menu';
  @Input() menuIconTrail: string = '';
  @Input() disabled!: boolean;
  @Input() menuType: string = 'Menu list';
  @Input() linksData: Array<any> = [];
  @Input() profile: any = {};

  constructor() { }
  /**
   * Handles menu click
   * @param event 
   */
  handleMenuClick(event: Event): void {
    console.log('Menu clicked', event);
    event.stopPropagation(); // Prevent the click event from propagating to the button
  }

  /**
   * Handles menu item click
   * @param item 
   */
  handleMenuItemClick(item: any) {
    console.log('Clicked on menu item:', item);
  }
}

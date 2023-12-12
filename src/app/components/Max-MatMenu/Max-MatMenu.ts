import { Component, Input, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

/**
 * @title Menu with icons
 */
@Component({
  selector: 'Max-MatMenu',
  templateUrl: './Max-MatMenu.html',
  styleUrls:['./Max-MatMenu.css'],
  standalone: true,
  imports: [MatButtonModule, MatMenuModule, MatIconModule, CommonModule],
})
export class MatMenuComponent {

  isOpen: boolean = false;
  @Input() text: string = 'More Menu';
  @Input() menuIconLead: string = 'menu';
  @Input() menuIconTrail: string = '';
  @Input() menuType: string = 'Menu list';
  @Input() linksData: Array<any> = [];
  @Input() profile: any = {};

  constructor() { }

  handleMenuClick(event: Event): void {
    console.log('Menu clicked', event);
    event.stopPropagation(); // Prevent the click event from propagating to the button
  }

  handleMenuItemClick(item: any) {
    console.log('Clicked on menu item:', item);
  }
}

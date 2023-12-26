import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';

/**
 * @title Menu with icons
 */
@Component({
  selector: 'MaxMenu',
  templateUrl: './MaxMenu.html',
  styleUrls: ['./MaxMenu.css'],
})
export class MaxMenu {

  isOpen: boolean = false;
  @Input() text: string = '';
  @Input() menuIconLead: string = '';
  @Input() menuIconTrail: string = '';
  @Input() disabled!: boolean;
  @Input() menuType: string = '';
  @Input() linksData: Array<any> = [];
  @Input() profile: any = {};
  @Input() isMultiple: boolean = false;
  @Input() variant!: string;
  @Input() fontWeight: string = '';
  @Input() textSize: string = '';
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  @Output() onSelect: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  @ViewChild('MatmenuTrigger') menuTrigger?: MatMenuTrigger;

  constructor() { }

  /**
   * Handles menu click
   * @param event 
   */
  handleMenuClick(event: Event): void {
    if (this.menuTrigger) {
      this.menuTrigger.openMenu();
    }
    event.stopPropagation();
  }

  handleSubmitClick(event: any): void {
    const selectedItems = this.linksData.filter((item) => item.selected);
    console.log('Selected items:', selectedItems);
    this.onSelect.emit(event);
  }

  handleResetClick(event: any): void {
    this.linksData.forEach((item) => (item.selected = false));
    if (this.menuTrigger) {
      this.menuTrigger.closeMenu();
      this.onClick.emit(event);
      console.log('Item Reset', event);
    }
  }
}
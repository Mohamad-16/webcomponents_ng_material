import {Component, Input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { CommonModule } from '@angular/common';

/**
 * @title Menu with icons
 */
@Component({
  selector: 'Max-MatMenu',
  templateUrl: 'Max-MatMenu.html',
  standalone: true,
  imports: [MatButtonModule, MatMenuModule, MatIconModule,CommonModule],
})
export class MatMenuComponent {

  isOpen: boolean = false;
  // @Input() sourceImageAvatar:any={}
  // @Input() menuPosition: string = '' // It contains menu position
  // @Input() menuSizes: string = '' // It contains menu sizes
  // @Input() menuIconSizes: string = '' // It contains menu iconSizes
  // @Input() menucontainerWidthData: string = '' // It contains menuContainerWidthData
  // @Input() menuVariants: string = '' //It contains menu variants
  // @Input() menuIconColor: string = '' // It conatins menu IconColor

  @Input() linksData: Array<any> = [  ];
  @Input() profile: any = {}


  openMenu() {
    this.isOpen = !this.isOpen;
    console.log('this.isOpen', this.isOpen);   
  }

}

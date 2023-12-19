import { CommonModule, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'MaxTab',
  templateUrl: './MaxTab.html',
  styleUrls: ['./MaxTab.css'],
  standalone: true,
  imports: [MatTabsModule, NgFor, CommonModule, MatIconModule, MatBadgeModule, MatListModule],
})
export class MaxTab {
  @Input() tabList: Array<any> = []; // set the tablist array value
  @Input() varient: string = ''; //for tab variant style {ex. fullWidth | normal}
  @Input() tabVariant: string = '' //primary ||accent||warn
  @Input() tabVariants: string = ''; //ButtonPrimary || ButtonGray || Underline || UnderlineFilled || ButtonWhiteBorder
  @Input() tabIcon: boolean = false;//tabIcon boolean, either true || false
  @Input() tabDirection: boolean = false; // defines tab direction either , true | false
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter(); //emit the chantab event

  /**
   * Tab variant data of mat tab
   */
  tabVariantData: any = {
    primary:''
  }

  /**
   * Tabs changes
   * @param event 
   */
  tabChanges(event:MatTabChangeEvent) {
    this.onSelectTabs.emit(event);
  }

}

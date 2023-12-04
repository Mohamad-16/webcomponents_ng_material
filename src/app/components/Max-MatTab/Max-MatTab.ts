import { CommonModule, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';
/**
 * @title Basic use of the tab group
 */
@Component({
  selector: 'Max-MatTab',
  templateUrl: 'Max-MatTab.html',
  standalone: true,
  imports: [MatTabsModule, NgFor, CommonModule, MatIconModule, MatBadgeModule, MatListModule],
})
export class MatTab {

  @Input() tabList: Array<any> = []; // set the tablist array value
  @Input() varient: string = ''; //for tab variant style {ex. fullWidth | normal}
  @Input() tabVariant: string = '' //primary ||accent||warn
  @Input() tabVariants: string = ''; //ButtonPrimary || ButtonGray || Underline || UnderlineFilled || ButtonWhiteBorder
  @Input() tabIcon: boolean = false;//tabIcon boolean, either true || false
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter(); //emit the chantab event


  /**
   * Tab variant data of mat tab
   */
  tabVariantData: any = {
    ButtonPrimary: "!text-hmc-600 !bg-white",
    ButtonGray: "!bg-gray-100 !border !border-slate-200 !text-gray-900",
    Underline: "!border-orbis-900 !text-orbis-900 !bg-transparent",
    UnderlineFilled: "!border-hmc-500 !text-hmc-600 !bg-hmc-100",
    ButtonWhiteBorder: "!bg-white !shadow-md !rounded !text-gray-900  "
  }

  /**
   * Tabs changes
   * @param event 
   */
  tabChanges(event: MatTabChangeEvent) {
    console.log(event)
  }


}

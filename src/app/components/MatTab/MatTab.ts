import { CommonModule, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';

/**
 * @title Basic use of the tab group
 */
@Component({
  selector: 'MatTab',
  templateUrl: 'MatTab.html',
  standalone: true,
  imports: [MatTabsModule, NgFor, CommonModule],
})
export class MatTab {

  @Input() tabList: Array<any> = []; // set the tablist array value
  @Input() varient: string = ''; //for tab variant style {ex. fullWidth | normal}
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter(); //emit the chantab event
@Input() tabVariant:string ='' //primary ||accent||warn
  tabChanges(event: MatTabChangeEvent) {
    console.log(event)
    }


}

import { Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { MatTabChangeEvent } from '@angular/material/tabs';

@Component({
  selector: 'MaxTab',
  templateUrl: './MaxTab.html',
  styleUrls: ['./MaxTab.css'],
})
export class MaxTab implements OnInit{
  @Input() tabList: Array<any> = []; // set the tablist array value
  @Input() varient: string = ''; //for tab variant style {ex. fullWidth | normal}
  @Input() tabVariant: string = '' //primary ||accent||warn
  @Input() tabVariants: string = ''; //ButtonPrimary || ButtonGray || Underline || UnderlineFilled || ButtonWhiteBorder
  @Input() tabIcon: boolean = false;//tabIcon boolean, either true || false
  @Input() tabDirection: boolean = false; // defines tab direction either , true | false
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter(); //emit the chantab event
  currentTabIndex: number = 0;
  
  ngOnInit(): void {
     this.currentTabIndex =  this.tabList.findIndex((x:any) => x.current === true)
  }

  /**
   * Tabs changes
   * @param event 
   */
  tabChanges(event:MatTabChangeEvent) {
    this.onSelectTabs.emit(event);
  }

}

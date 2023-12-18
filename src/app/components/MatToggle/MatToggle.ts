import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { CommonModule } from '@angular/common';


/**
 * @title Basic slide-toggles
 */
@Component({
  selector: 'MatToggle',
  templateUrl: 'MatToggle.html',
  standalone: true,
  imports: [MatSlideToggleModule,CommonModule],
})


export class MatToggleComponent implements OnInit {
  @Output() onToggleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
  
  isChecked: boolean = false;
  @Input() variant = 'primary';
  @Input() toggleTitle = '';
  @Input() SubToggleTitle = '';

  constructor() { }

  ngOnInit(): void { }

  /**
   * Determines whether toggle on
   */
  onToggle() {
    this.isChecked = !this.isChecked;
    console.log(' this.isChecked', this.isChecked);
    this.onToggleChange.emit(this.isChecked);
  }

  variantData:any={
    "primary":
      {
        "toggle":"bg-gray-200  dark:peer-focus:ring-blue-800  peer dark:bg-darkhmc-700  peer-checked:after:border-white  after:bg-white after:border-gray-300  dark:border-darkhmc-600 peer-checked:!bg-hmc-900",
        "toggleTitle":"text-gray-700",
        "toggleSubTitle":"text-gray-500",
      }
    
  }

  
}



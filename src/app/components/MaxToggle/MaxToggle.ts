import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ThemePalette } from '@angular/material/core';

/**
 * @title Basic slide-toggles
 */
@Component({
  selector: 'MaxToggle',
  templateUrl: './MaxToggle.html',
  styleUrls: ['./MaxToggle.css']
})


export class MaxToggle implements OnInit {
  @Output() onToggleChange: EventEmitter<boolean> = new EventEmitter<boolean>();

  isChecked: boolean = false;
  @Input() variant: ThemePalette = 'primary';
  @Input() toggleTitle = '';
  @Input() SubToggleTitle = '';
  @Input() disabled!: boolean;
  @Input() checked!: boolean;


  constructor() { }

  ngOnInit(): void { }

  /**
   * Determines whether toggle on
   */
  onToggle() {
    this.isChecked = !this.isChecked;
    this.onToggleChange.emit(this.isChecked);
  }

  variantData: any = {
    "primary":
    {
      "toggle": "bg-gray-200  dark:peer-focus:ring-blue-800  peer dark:bg-darkhmc-700  peer-checked:after:border-white  after:bg-white after:border-gray-300  dark:border-darkhmc-600 peer-checked:!bg-hmc-900",
      "toggleTitle": "text-gray-700",
      "toggleSubTitle": "text-gray-500",
    }

  }


}



import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'Max-MatChips',
  templateUrl: './Max-MatChips.html',
  styleUrls: ['./Max-MatChips.css'],
  standalone: true,
  imports: [CommonModule, MatChipsModule, FormsModule, MatIconModule]
})
export class MaxMatChipsComponent {
  @Input() removable: boolean = false;
  @Input() isCount: boolean = false;
  @Input() isImage: boolean = false;
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() fruits: Array<any> = [];
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter(); // for emit the output event

  /**
   * Handles click
   * @param event 
   */
  handleClick(event: any) {
    this.onClickEmit.emit(event);
  }

  /**
   * Removes max mat chips component
   * @param fruit 
   */
  remove(fruit: { name: string; count: number; }): void {
    const index = this.fruits.indexOf(fruit);

    if (index >= 0) {
      this.fruits.splice(index, 1);
    }
  }
}

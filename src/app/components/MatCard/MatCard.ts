import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { NgIf } from '@angular/common';

@Component({
  selector: 'MatCard',
  templateUrl: './MatCard.html',
  styleUrls: ['./MatCard.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatDividerModule, MatIconModule]
})
export class MatCardComponent {
  @Input() cardTitle: string = "";// it contains card title text
  @Input() subTitle: string = "";// it contains card title text
  @Input() text: string = "";// it contains card content text
  @Input() submitText: string = "";// it contains submit button text
  @Input() cancelText: string = "";// it contains cancel button text
  @Input() buttonVisible: boolean = false;// it defines true | false for card button visible
  @Output() onClickEmit: EventEmitter<any> = new EventEmitter(); // for emit the output event

  handleClick(event: any) {
    this.onClickEmit.emit(event);
  }

}

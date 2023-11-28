import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DirectionService } from 'src/app/service/direction/direction.service';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'MatDirection',
  standalone: true,
  imports: [CommonModule,FormsModule,MatCheckboxModule],
  templateUrl: './MatDirection.html',
  styleUrls: ['./MatDirection.css']
})
export class MatDirection {

  isRTL = false;

  constructor(private directionService: DirectionService) {
    // Initialize direction based on service
    this.isRTL = this.directionService.getDirection() === 'rtl';
  }
  ngOnInit(): void {
  
  }

  toggleDirection(): void {
    const direction = this.isRTL ? 'rtl' : 'ltr';
    this.directionService.setDirection(direction);
    this.setHtmlDirection();
  }

  private setHtmlDirection(): void {
    const htmlTag = document.getElementsByTagName('html')[0];
    htmlTag.setAttribute('dir', this.isRTL ? 'rtl' : 'ltr');
  }
}

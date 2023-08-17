import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemingService } from 'src/app/service/theming/theming.service';

@Component({
  selector: 'MatTheming',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './MatTheming.html',
  styleUrls: ['./MatTheming.css']
})
export class MatTheming {

  constructor(private themingService: ThemingService) {}

 
  loadTheme(themeName: string): void {
    this.themingService.loadTheme(themeName);
  }
}

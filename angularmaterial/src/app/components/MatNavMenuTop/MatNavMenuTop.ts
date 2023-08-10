import {Component, Input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatSidenavModule } from '@angular/material/sidenav';
import { CommonModule } from '@angular/common';
import { ThemePalette } from '@angular/material/core';

/**
 * @title Basic toolbar
 */
@Component({
  selector: 'MatNavMenuTop',
  templateUrl: 'MatNavMenuTop.html',
  styleUrls: ['MatNavMenuTop.css'],
  standalone: true,
  imports: [
    FlexLayoutModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatListModule,
    MatSidenavModule,
    CommonModule
  ],
})
export class MatNavMenuTop {

  @Input() menuList:any;
  @Input() profileData:any;
  @Input()color: ThemePalette;
  defaultColor: ThemePalette  = 'primary'
}

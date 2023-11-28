import {Component, Input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatBadgeModule} from '@angular/material/badge';
import { ThemePalette } from '@angular/material/core';
/**
 * @title Badge overview
 */
@Component({
  selector: 'MatBadge',
  templateUrl: 'MatBadge.html',
  styleUrls: ['./MatBadge.css'],
  standalone: true,
  imports: [MatBadgeModule, MatButtonModule, MatIconModule],
})
export class MatBadgeComponent {
@Input() badgeposition :any= "" //above|| below || before ||after.
@Input() buttonText:any =""
@Input() badgeData:any =""
@Input() badgeColor:any ="" //'primary'- Represents the primary color||'accent': Represents the accent color || 'warn': Represents the warn color||'basic': Represents a basic color, which is usually the default color||'primary-contrast': Represents the contrast color for the primary color ||'accent-contrast': Represents the contrast color for the accent color ||'warn-contrast': Represents the contrast color for the warn color.
@Input() disabled:boolean | undefined; //true || false
@Input() hidden:boolean | undefined; //true || false
@Input() overlap:boolean | undefined; //true || false
@Input() description:any | undefined;
@Input() size:any ='medium' //small || medium ||large
}

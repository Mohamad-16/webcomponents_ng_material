import {Component, Input} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {NgIf} from '@angular/common';
import {MatSidenavModule} from '@angular/material/sidenav';

/**
 * @title Autosize sidenav
 */
@Component({
  selector: 'MatSideNav',
  templateUrl: 'MatSideNav.html',
  styleUrls: ['MatSideNav.css'],
  standalone: true,
  imports: [MatSidenavModule, NgIf, MatButtonModule],
})
export class MatSideNav {
  // showFiller = false;
  btnText='Toggle Sidenav'
  @Input() slideOvertitle!: string; // slideover header title
}

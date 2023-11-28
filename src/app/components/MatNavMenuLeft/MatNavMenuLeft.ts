import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule, MatNavList } from '@angular/material/list';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'MatNavMenuLeft',
  standalone: true,
  imports: [CommonModule,
    BrowserModule,
    BrowserAnimationsModule,
    MatSidenavModule,
    MatListModule,
    RouterModule    ,
    MatIconModule,
    MatToolbarModule
    ],
  templateUrl: './MatNavMenuLeft.html',
  styleUrls: ['./MatNavMenuLeft.css']
})
export class MatNavMenuLeft {
  sidenavItems = [
    { name: 'Home', link: '/home' ,icon:'home'},
    { name: 'About', link: '/about',icon:'home' },
    { name: 'Contact', link: '/contact',icon:'home' },
    // Add more items as needed
  ];



  @ViewChild('sidenav') sidenav: MatSidenav | undefined;
  isExpanded = true;
  showSubmenu: boolean = false;
  isShowing = false;
  showSubSubMenu: boolean = false;

}

import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {NgIf} from '@angular/common';
import {MatDrawerMode, MatSidenavModule} from '@angular/material/sidenav';
import { AutoFocusTarget } from '@angular/cdk/dialog';
import { Observable } from 'rxjs';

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
  @Input()autoFocus !: AutoFocusTarget | string | boolean ;
  @Input() disableClose !: boolean ; // true || false
  @Input()mode !: MatDrawerMode; // Mode of the drawer; 'over'|| 'push' || 'side'
  @Input() opened !: boolean // true || false
  @Input()  position !: any //'start' | 'end'
  
  @Output() isOpened: EventEmitter<any> = new EventEmitter();


  openedChange(){
    debugger
this.isOpened.emit( this.opened);
console.log(this.isOpened);
// drawer.toggle
  }
}

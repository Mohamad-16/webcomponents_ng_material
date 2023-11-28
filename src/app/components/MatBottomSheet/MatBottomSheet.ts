// MatBottomSheet.component.ts

import { Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import { NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheetModule, MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatListModule } from '@angular/material/list';


export interface SheetDataItem {
  link: string;
  title: string;
  description: string;
}

@Component({
  selector: 'MatBottomSheet',
  templateUrl: './MatBottomSheet.html',
  styleUrls: ['./MatBottomSheet.css'],
  standalone: true,
  imports: [MatBottomSheetModule, MatButtonModule, NgIf, MatListModule]
})
export class MatBottomSheetComponent {
  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: SheetDataItem,
    public _bottomSheetRef: MatBottomSheetRef<MatBottomSheetComponent>
  ) { }
  @Input() link: string =''//anchor tag text
  @Input() title: string =''//t contain title text
  @Input() description: string =''//it contain description text
  @Input() open: any = false; // sheet open True | False
  @Output() linkClicked: EventEmitter<any> = new EventEmitter();

  openLink(event: MouseEvent): void {
    this._bottomSheetRef.dismiss();
    event.preventDefault();
    this.linkClicked.emit(event);
  }

}

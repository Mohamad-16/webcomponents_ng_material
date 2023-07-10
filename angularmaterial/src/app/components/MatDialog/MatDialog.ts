import { Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

export interface DialogData {
  animal: 'panda' | 'unicorn' | 'lion';
}

/**
 * @title Injecting data when opening a dialog
 */


@Component({
  selector: 'MatDialog',
  templateUrl: 'MatDialog.html',
  standalone: true,
  imports: [MatDialogModule, NgIf, MatButtonModule],
})
export class MatDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData) { }

  @Input() actionText: string = ''; // Action Button text
  @Input() cancelText: string = ''; // Cancel Button text
  @Input() open: any = false; // Modal open True | False
  @Output() onCloseModel: EventEmitter<any> = new EventEmitter
  @Input() modalTitle: string = '';// its contain a modalTitle  text
  @Input() modalDescription: string = '';// its contain a modalDescription  text

}
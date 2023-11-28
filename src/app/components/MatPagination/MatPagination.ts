import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { JsonPipe } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

/**
 * @title Configurable paginator
 */
@Component({
  selector: 'MatPagination',
  templateUrl: 'MatPagination.html',
  styleUrls: ['MatPagination.css'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatSlideToggleModule,
    MatPaginatorModule,
    JsonPipe,
  ],
})
export class MatPagination {
  @Input() dataLength = 100;
  @Input() pageSize = 5;
  @Output() onPageEvent: EventEmitter<any> = new EventEmitter();
  @Input() pageIndex = 0;

  pageEvent!: PageEvent;
  @Input() showFirstLastButtons !:boolean;

  handlePageEvent(e: PageEvent) {
    this.pageEvent = e;
    this.dataLength = e.length;
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;

    const response = {
      "page": this.pageIndex+1,
      "pageEvent": e
    }
    // console.log(response);
    this.onPageEvent.emit(response);
  }


}

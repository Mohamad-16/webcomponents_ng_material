import {HttpClient} from '@angular/common/http';
import {Component, ViewChild, AfterViewInit, Input, TrackByFunction, Output, EventEmitter} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule, SortDirection} from '@angular/material/sort';
import {merge, Observable, of as observableOf} from 'rxjs';
import {catchError, map, startWith, switchMap} from 'rxjs/operators';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {NgIf, DatePipe} from '@angular/common';

/**
 * @title Table retrieving data through HTTP
 */
@Component({
  selector: 'MatTable',
  styleUrls: ['MatTable.css'],
  templateUrl: 'MatTable.html',
  standalone: true,
  imports: [
    NgIf,
    MatProgressSpinnerModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    DatePipe,
  ],
})
export class MatTable  {
  displayedColumns: string[] = ['column1','column2','column3'];
  @Input() dataSource!: MatTableDataSource<any>;
  @Input()  fixedLayout !: boolean;
  @Input() multiTemplateDataRows !: boolean;
  // @Input() trackBy !: TrackByFunction<any> ;
  @Output() contentChanged : EventEmitter<any> = new EventEmitter();
  @ViewChild(MatSort, { static: true })
  sort!: MatSort;
  @Input() columnList:any=[]

  trackBy = (_index: number, item: any) => {
    return item.Id;
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource(this.columnList);
    this.dataSource.sort = this.sort;
    // this.contentChanged.emit()

  }

  datachange(event:any){
    this.contentChanged.emit(event)
    console.log('table cliked')
  }
}
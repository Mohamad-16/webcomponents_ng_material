import {ChangeDetectorRef, Component, ContentChildren, EventEmitter, Input, Output, QueryList, ViewChild} from '@angular/core';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatNativeDateModule} from '@angular/material/core';
import { AccordionItem } from './accordion-item.directive';
import { CommonModule, NgFor } from '@angular/common';
import { animate, state, style, transition, trigger } from '@angular/animations';

/**
 * @title Accordion with expand/collapse all toggles
 */
@Component({
  selector: 'MatAccordion',
  templateUrl: 'MatAccordion.html',
  styleUrls: ['MatAccordion.css'],
  standalone: true,
  imports: [
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgFor,
    CommonModule
  ],
  animations: [
    trigger('contentExpansion', [
      state('expanded', style({ height: '*', opacity: 1, visibility: 'visible' })),
      state('collapsed', style({ height: '0px', opacity: 0, visibility: 'hidden' })),
      transition('expanded <=> collapsed', animate('200ms cubic-bezier(.37,1.04,.68,.98)')),
    ]),
  ],
})
export class MatAccordionComponent {
  @ViewChild(MatAccordion)
  accordion!: MatAccordion;
  expanded = new Set<number>();
  @Input() collapsing = true;
  @ContentChildren(AccordionItem) items!: QueryList<AccordionItem>;
  @Output() onEmitData:EventEmitter<any>=new EventEmitter()
  constructor(private readonly cdr: ChangeDetectorRef){}
  
  getToggleState (index: number) {
 
    return this.toggleState.bind(this, index);
  };

  toggleState = (index: number,item:any) => {
  this.onEmitData.emit(item)
    if (this.expanded.has(index)) {
      this.expanded.delete(index);
    } else {
      if (this.collapsing) {
        this.expanded.clear();
      }
      this.expanded.add(index);
    }
  };
}

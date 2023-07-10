import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatButtonModule} from '@angular/material/button';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatAutocompleteComponent } from './components/MatAutocomplete/MatAutocomplete';
import { MatBadgeComponent } from './components/MatBadge/MatBadge';
import { MatButtonComponent } from './components/MatButton/MatButton';
import { CommonModule } from '@angular/common';
import { MatCheckboxComponent } from './components/MatCheckbox/MatCheckbox';
import { MatDatePickerComponent } from './components/MatDatePicker/MatDatePicker';
import { MatDialogComponent } from './components/MatDialog/MatDialog';
import { MatAccordionComponent } from './components/MatAccordion/MatAccordion';
import { MatInputComponent } from './components/MatInput/MatInput';



@NgModule({
  declarations: [
    AppComponent,
    
  ],
  imports: [
    BrowserModule,
    CommonModule,
    MatButtonModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatAutocompleteComponent,
    MatBadgeComponent,
    MatButtonComponent,
    MatCheckboxComponent,
    MatDatePickerComponent,
    MatDialogComponent,
    MatAccordionComponent,
    MatInputComponent
   
    
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

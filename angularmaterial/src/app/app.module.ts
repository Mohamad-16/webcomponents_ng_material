import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatAutocompleteComponent } from './components/MatAutocomplete/MatAutocomplete';
import { MatBadgeComponent } from './components/MatBadge/MatBadge';
import { MatButtonComponent } from './components/MatButton/MatButton';
import { CommonModule } from '@angular/common';
import { MatCheckboxComponent } from './components/MatCheckbox/MatCheckbox';


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatAutocompleteComponent,
    MatBadgeComponent,
    MatButtonComponent,
    MatCheckboxComponent
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

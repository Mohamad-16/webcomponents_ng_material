import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatAutocompleteComponent } from './components/MatAutocomplete/MatAutocomplete';
import { MatBadgeComponent } from './components/MatBadge/MatBadge';
import { MatButtonComponent } from './components/Max-MatButton/Max-MatButton';
import { CommonModule } from '@angular/common';
import { MatCheckboxComponent } from './components/Max-MatCheckbox/Max-MatCheckbox';
import { MatDatePickerComponent } from './components/Max-MatDatePicker/Max-MatDatePicker';
import { MatDialogComponent } from './components/MatDialog/MatDialog';
import { MatAccordionComponent } from './components/MatAccordion/MatAccordion';
import { MatInputComponent } from './components/Max-MatInput/Max-MatInput';
import { MatMenuComponent } from './components/Max-MatMenu/Max-MatMenu';
import { MatIconComponent } from './components/MatIcon/MatIcon';
import { MatDropdownComponent } from './components/MatDropdown/MatDropdown';
import { MatTextareaComponent } from './components/MatTextarea/MatTextarea';
import { MatInputAddonSuffixComponent } from './components/MatInputAddonSuffix/MatInputAddonSuffix';
import { MatInputAddonPrefixComponent } from './components/MatInputAddonPrefix/MatInputAddonPrefix';
import { MatToggleComponent } from './components/MatToggle/MatToggle';
import { MatRadioComponent } from './components/Max-MatRadio/Max-MatRadio';
import { MatLoaderComponent } from './components/MatLoader/MatLoader';
import { MatProgressbarComponent } from './components/MatProgressbar/MatProgressbar';
import { MatTab } from './components/Max-MatTab/Max-MatTab';
import { MatStepper } from './components/MatStepper/MatStepper';
import { MatTable } from './components/MatTable/MatTable';
import { MatSideNav } from './components/MatSideNav/MatSideNav';
import { MatPagination } from './components/MatPagination/MatPagination';
import { AccordionItem } from './components/MatAccordion/accordion-item.directive';
import { AccordionContent } from './components/MatAccordion/accordion-content.directive';
import { AccordionHeader } from './components/MatAccordion/accordion-header.directive';
import { AccordionTitle } from './components/MatAccordion/accordion-title.directive';
import { MatToolBar } from './components/MatToolBar/MatToolBar';
import { MatNavMenuLeft } from './components/MatNavMenuLeft/MatNavMenuLeft';


import { MatDirection } from './components/MatDirection/MatDirection';
import { MatBottomSheetComponent } from './components/MatBottomSheet/MatBottomSheet';
import { MatCardComponent } from './components/MatCard/MatCard';
import { FormsModule } from '@angular/forms';
import { MaxMatButtonToggleComponent } from './components/Max-MatButtonToggle/Max-MatButtonToggle';
import { MaxMatChipsComponent } from './components/Max-MatChips/Max-MatChips';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatRippleModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MaxMatTimePickerComponent } from './components/Max-MatTimePicker/Max-MatTimePicker';
import { MatTabsModule } from '@angular/material/tabs';
@NgModule({
  declarations: [
    AppComponent,
    AccordionItem,
    AccordionContent,
    AccordionTitle,
    AccordionHeader,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    MatButtonModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatRippleModule,
    MatChipsModule,
    MatIconModule,
    MatFormFieldModule,
    MatRadioModule,
    MatDirection,
    MatSelectModule,
    MatBadgeModule,
    MatListModule,
    MatDividerModule,
    MatMenuModule,
    MatTabsModule,

    MatAutocompleteComponent,
    MatBadgeComponent,
    MatButtonComponent,
    MatCardComponent,
    MatCheckboxComponent,
    MatDatePickerComponent,
    MatDialogComponent,
    MatAccordionComponent,
    MatInputComponent,
    MatBottomSheetComponent,
    MatInputAddonSuffixComponent,
    MatInputAddonPrefixComponent,
    MatMenuComponent,
    MatIconComponent,
    MatDropdownComponent,
    MatTextareaComponent,
    MatToggleComponent,
    MatRadioComponent,
    MatLoaderComponent,
    MatTab,
    MatProgressbarComponent,
    MatStepper,
    MatTable,
    MatSideNav,
    MatPagination,
    MatToolBar,
    MatNavMenuLeft,
    MaxMatButtonToggleComponent,
    MaxMatChipsComponent,
    MaxMatTimePickerComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

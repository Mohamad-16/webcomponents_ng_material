import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatAutocompleteComponent } from './components/MatAutocomplete/MatAutocomplete';
import { MatBadgeComponent } from './components/MatBadge/MatBadge';
import { MaxButton } from './components/MaxButton/MaxButton';
import { CommonModule } from '@angular/common';
import { MaxCheckbox } from './components/MaxCheckbox/MaxCheckbox';
import { MaxDatePicker } from './components/MaxDatePicker/MaxDatePicker';
import { MatDialogComponent } from './components/MatDialog/MatDialog';
import { MatAccordionComponent } from './components/MatAccordion/MatAccordion';

import { MaxMenu } from './components/MaxMenu/MaxMenu';
import { MatIconComponent } from './components/MatIcon/MatIcon';
import { MaxDropdown } from './components/MaxDropdown/MaxDropdown';
import { MatTextareaComponent } from './components/MatTextarea/MatTextarea';
import { MatInputAddonSuffixComponent } from './components/MatInputAddonSuffix/MatInputAddonSuffix';
import { MatInputAddonPrefixComponent } from './components/MatInputAddonPrefix/MatInputAddonPrefix';
import { MaxToggle } from './components/MaxToggle/MaxToggle';
import { MaxRadio } from './components/MaxRadio/MaxRadio';
import { MatLoaderComponent } from './components/MatLoader/MatLoader';
import { MatProgressbarComponent } from './components/MatProgressbar/MatProgressbar';
import { MaxTab } from './components/MaxTab/MaxTab';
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
import { MaxGroupButton } from './components/MaxGroupButton/MaxGroupButton';
import { MaxBadge } from './components/MaxBadge/MaxBadge';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { MaxInputBox } from './components/MaxInputBox/MaxInputBox';
import { MaxTimePicker } from './components/MaxTimePicker/MaxTimePicker';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
@NgModule({
  declarations: [
    AppComponent,
    AccordionItem,
    AccordionContent,
    AccordionTitle,
    AccordionHeader,
    MaxButton,
    MaxInputBox,
    MaxDropdown,
    MaxTab,
    MaxToggle,
    MaxCheckbox,
    MaxMenu,
    MaxDatePicker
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
    MatInputModule,
    MatDatepickerModule,
    MatDialogModule,
    FormsModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    MatNativeDateModule,

    MatAutocompleteComponent,
    MatBadgeComponent,
    MatCardComponent,
    MatDialogComponent,
    MatAccordionComponent,
    MatBottomSheetComponent,
    MatInputAddonSuffixComponent,
    MatInputAddonPrefixComponent,
    MatIconComponent,
    MatTextareaComponent,
    MatLoaderComponent,
    MatProgressbarComponent,
    MatStepper,
    MatTable,
    MatSideNav,
    MatPagination,
    MatToolBar,
    MatNavMenuLeft,

    MaxGroupButton,
    MaxRadio,
    MaxBadge,
    MaxTimePicker
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogComponent } from './components/MatDialog/MatDialog';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(public dialog: MatDialog) { }

  title = 'angularMaterial';

  //MatDialog
  openDialog() {
    this.dialog.open(MatDialogComponent, {

    });
  }
  //MatMenu

  linksData: Array<any> = [
    {
      href: "/account-settings",
      label: "Redial",
      icon: "dialpad",
      content: "K - > T",
    },
    {
      href: "/support",
      label: "Check voice mail",
      icon: "voicemail",
      content: "K - > A",
    },
    {
      href: "/license",
      label: "notifications",
      icon: "notifications_off",
      content: "K - > B",
    }

  ];

  // MatDropdown data
  dropdownData = ([
    { name: 'Home', icon: '', routerLink: '#', current: true },
    { name: 'Trending', icon: '', routerLink: '#', current: false },
    { name: 'Bookmarks', icon: '', routerLink: '#', current: false },
    { name: 'Messages', icon: '', routerLink: '#', current: false },
    { name: 'Bulk Upload', icon: '', routerLink: '#', current: false },
  ]);

  //AutoComplete
  autoCompleteDataList = [
    { id: 1, name: 'Wade Cooper' },
    { id: 2, name: 'Arlene Mccoy' },
    { id: 3, name: 'Devon Webb' },
    { id: 4, name: 'Tom Cook' },
    { id: 5, name: 'Tanya Fox' },
    { id: 6, name: 'Hellen Schmidt' },
  ];

  //Badge
  badgeposition = "above after" //above|| below || before ||after.
  buttonText = "Badge"
  badgeData = "3"
  badgeColor = "accent" //'primary'- Represents the primary color||'accent': Represents the accent color || 'warn': Represents the warn color||'basic': Represents a basic color, which is usually the default color||'primary-contrast': Represents the contrast color for the primary color ||'accent-contrast': Represents the contrast color for the accent color ||'warn-contrast': Represents the contrast color for the warn color.


  //MatButton
  buttonEvent(event: any) {
    console.log(event);
  }

  //MatCheckbox 
  getCheckBoxEvnt(event: any) {
    console.log(event);
  }
  //MatDatePicker
  getDateEvent(event: any) {
    console.log(event)
  }
  //MatDropdown
  showOptions(ev: any) {
    console.log(ev);
  }

  //MatInput
  getInputData(event: any) {
    console.log(event)

  }

  //MatInput
  getInputAddonSuffixData(event: any) {
    console.log(event)

  }

  getInputAddonPreffixData(event: any) {
    console.log(event)

  }
  getTextAreaData(event:any){
console.log(event)
  }

}
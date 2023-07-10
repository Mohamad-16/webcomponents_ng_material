import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogComponent } from './components/MatDialog/MatDialog';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(public dialog: MatDialog) {}

  title = 'angularMaterial';

//MatDialog
openDialog() {
  this.dialog.open(MatDialogComponent, {
  
  });
}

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
getDateEvent(event:any){
console.log(event)
}

}
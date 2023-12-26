import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogComponent } from './components/MatDialog/MatDialog';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatBottomSheetComponent } from './components/MatBottomSheet/MatBottomSheet';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatDrawerMode } from '@angular/material/sidenav';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(public dialog: MatDialog, public _bottomSheet: MatBottomSheet) { }

  title = 'angularMaterial';

  //MatLoader
  spinnerColor: ThemePalette = "accent"; //primary || accent || warn
  spinnerMode: ProgressSpinnerMode = "indeterminate"; //determinate, indeterminate, buffer, query, defaults to 'determinate'
  spinnerValue: number = 50; //Value of the progress bar
  strokeWidth: number = 5; //Stroke width of the progress spinner
  diameter = 100;//The diameter of the progress spinner (will set width and height of svg).


  //MatTable

  columnList = [
    { column1: 'Data A', column2: 'Data 1', column3: 'Entry 1' },
    { column1: 'Data B', column2: 'Data 3', column3: 'Entry 2' },
    { column1: 'Data C', column2: 'Data 2', column3: 'Entry 3' }]
  fixedLayout = false //true || false ||'Whether to use a fixed table layout. Enabling this option will enforce consistent column widths and optimize rendering sticky styles for native tables. No-op for flex tables.'
  multiTemplateDataRows = false //true || false
  contentChanged: any;

  //MatPagination

  dataLength = 50 //pagination data length
  pageSize = 10 // items per page 
  pageIndex = 0
  showFirstLastButtons = true // true||false ||'It will show an entire first and last page button'. 

  //MatStepper


  stepperData = [
    {
      id: 1,
      status: 'progress',
      // "content": "step1"
    },
    {
      id: 2,
      status: 'pending',
      // "content": "step2"
    },
    {
      id: 3,
      status: 'pending',
      // "content": "hellohar"
    },
  ];

  stepperColor: ThemePalette = 'accent'  //primary ||accent||warn
  //MatSideNav

  slideOvertitle = 'Pannel Title'
  sideNavdisableClose = false //Whether the drawer can be closed with the escape key or by clicking on the backdrop.
  sideNavmode: MatDrawerMode = 'push' // Mode of the drawer; 'over'|| 'push' || 'side'
  sideNavOpened = false  // true || false
  position = 'start' // 'start' | 'end'

  //MatMenu

  linksData: Array<any> = [
    {
      href: "/account-settings",
      label: "PDF",
      icon: "",
      content: "K - > T",
    },
    {
      href: "/support",
      label: "CVR",
      icon: "",
      content: "K - > A",
    },
    {
      href: "/license",
      label: "PNG",
      icon: "",
      content: "K - > B",
    },
    {
      href: "/license",
      label: "Template",
      icon: "",
      content: "K - > B",
    },
    {
      href: "/license",
      label: "Format",
      icon: "",
      content: "K - > B",
    },

  ];
  //MatTabs
  tabVariant = 'warn'  //primary ||accent||warn
  tabs = [
    {
      name: 'My Account',
      routerLink: '',
      icon: '',
      current: false,
      count: '',
      content: 'In your Google Account, you can see and manage your info, activity, security options, and privacy preferences to make Google work better for you.'
    },
    {
      name: 'Company',
      routerLink: '',
      icon: '',
      current: false,
      count: '',
      content: 'Personal info. To edit the info that you use on Google services, like your name and photo, sign in to your account. You can also choose what ...'
    },
    {
      name: 'Team Members',
      routerLink: '',
      icon: '',
      current: true,
      count: '',
      content: 'In your Google Account, you can see and manage your info, activity, security options, and privacy preferences to make Google work better for you.'

    },
    {
      name: 'Billing',
      routerLink: '',
      icon: '',
      current: false,
      count: '',
      content: 'Personal info. To edit the info that you use on Google services, like your name and photo, sign in to your account. You can also choose what ...'

    },
  ];

  // MaxDropdown data
  dropdownData = ([
    { name: 'Home', icon: '', routerLink: '#', current: true },
    { name: 'Trending', icon: '', routerLink: '#', current: false },
    { name: 'Bookmarks', icon: '', routerLink: '#', current: false },
    { name: 'Messages', icon: '', routerLink: '#', current: false },
    { name: 'Bulk Upload', icon: '', routerLink: '#', current: false },
  ]);

  multipleSelect = false //true || false
  dropdownDisable = false //true || false
  hideSingleSelectionIndicator = true //true || false
  disableOptionCentering = false //true || false
  disableRipple = false //true || false
  panelWidth = '100%';
  dropDownAriaLabel: string = 'Select an option';
  selectAppear = 'outline';// outline | fill -it defined field outline border
  selectFloatLabel = 'always';// always | never - restrict the floating label & lable will be on top border
  //AutoComplete
  autoCompleteDataList = [
    { id: 1, name: 'Wade Cooper' },
    { id: 2, name: 'Arlene Mccoy' },
    { id: 3, name: 'Devon Webb' },
    { id: 4, name: 'Tom Cook' },
    { id: 5, name: 'Tanya Fox' },
    { id: 6, name: 'Hellen Schmidt' },
  ];

  //MatCard
  cardContent = 'Welcome to Davinci!';// contains the main content text
  cardTitle = 'Davinci Inagoration'; // it contains the card title text
  subTitle = ''; //it contains the sub-text
  submit = 'Submit';// button text
  cancel = 'Cancel'// button text
  buttonVisible = true;// true | false  it defines the button visiblity
  cardEvent(event: any) {
    console.log('Card Clicked.', event);
  }

  //Badge
  badgeposition = "above after" //above|| below || before ||after.
  buttonText = "Badge"
  badgeData = "3"
  badgeColor = "primary" //'primary'- Represents the primary color||'accent': Represents the accent color || 'warn': Represents the warn color||'basic': Represents a basic color, which is usually the default color||'primary-contrast': Represents the contrast color for the primary color ||'accent-contrast': Represents the contrast color for the accent color ||'warn-contrast': Represents the contrast color for the warn color.
  //MatRadio
  direction = 'row' //row || column
  inputData = [
    {
      title: 'title',
      description: 'Label 1'
    },
    {
      title: 'name',
      description: 'Label 2'
    },
  ];

  //MaxToggle
  color = 'primary' //primary ||accent||warn
  toggleText = 'Toggle'
  toggleChecked = false;
  toggleDisableRipple = false;
  toggleDisabled = false;
  // hideIcon = true;
  id = ''
  toggleLabelPosition: 'before' | 'after' = 'after' //'before' | 'after'
  name = 'Togle Name';
  toggleRequired = true;

  //MaxBadge
  removable = true;// to remove the chips, true | false
  chipImg = 'https://material.angular.io/assets/img/examples/shiba1.jpg';//defines the chip image
  chipText = 'Banana'
  chipCount = '7'
  chipAction = 'close'

  chipsEvent(event: any) {
    console.log('Chip clicked', event);
  }

  //  MatToolBar

  menuList = [
    {
      name: 'Home',
      icon: 'home',
      routerLink: '#',
      current: false,
    },
    {
      name: 'Dashboard',
      icon: 'dashboard',
      routerLink: '#',
      current: true,
    },
    {
      name: 'Share',
      icon: 'share',
      routerLink: '#',
      current: true,
    },
    {
      name: 'Favorite',
      icon: 'favorite',
      routerLink: '#',
      current: true,
    },
  ];

  profileData = {
    profileImage:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Mitchell starc',
    email: 'loremipsum@gmail.com',
    profileOptions: [
      {
        name: 'profile',
        routerLink: '',
      },
      {
        name: 'Settings',
        routerLink: '',
      },
      {
        name: 'Sing out',
        routerLink: '',
      },
    ],
  };
  navColor: ThemePalette = 'primary'  //primary ||accent||warn

  //MatButtonTogglGroup
  buttonGroup = [
    { value: 'Left', text: 'Bold', disabled: false, icon: 'add' },
    { value: 'Middle', text: 'Italic', disabled: false, icon: 'add' },
    { value: 'Right', text: 'Underline', disabled: false, icon: 'add' }
  ];
  onButtonClick(event: any) {
    console.log(event);
  }

  //MatDialog
  openDialog() {
    const dialogRef = this.dialog.open(MatDialogComponent, {

    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');

    });
  }

  // MatBottomSheet
  openBottomSheet(): void {

    const bottomSheetRef = this._bottomSheet.open(MatBottomSheetComponent, {

    });
    bottomSheetRef.afterDismissed().subscribe(result => {
      console.log('Bottom sheet was closed');

    })
    bottomSheetRef.instance.linkClicked.subscribe((clickedItem) => {
      console.log('The Bottom sheet was closed');
      // Handle the clicked item as needed
    });
  }

  //MaxToggle

  getToggleData(event: any) {
    console.log(event)
  }
  //MatAutoComplete
  autoCompleteEvent(event: any) {
    console.log('autoCompleteEvent', event);
  }
  //MatButton
  buttonEvent(event: any) {
    console.log(event);
  }

  //MatCheckbox 
  inputcheckBoxData = [
    {
      title: 'Label 1',
      description: 'description',
      checked: false,
      indeterminate: false
    },
    {
      title: 'Label 2',
      description: 'name',
      checked: true,
      indeterminate: false
    },
    {
      title: 'Label 3',
      description: 'status',
      checked: true,
      indeterminate: true
    }
  ];
  getCheckBoxEvnt(event: any) {
    console.log(event);
  }
  //MaxDatePicker
  getDateEvent(event: any) {
    console.log(event)
  }
  clearInput(event: any) {
    console.log(event);
  }
  //MaxDropdown
  showOptions(event: any) {
    console.log(event, "drop");
  }
  onToggle(event: any) {
    console.log(event, 'toggle');
  }

  //MaxInputBox
  inputType = 'text';// text |  number | email | password -its defines input type
  inputLabel = 'LABEL';// It contains a lable text
  inputPlaceHolder = 'PLACEHOLDER';// It contains a placeholder text
  appearance = 'outline';// outline | fill -it defined field outline border
  inputFloatLabel = 'always';// always | never - restrict the floating label & lable will be on top border
  inputHint = 'HINT TEXT';
  getInputData(event: any) {
    console.log(event)
  }
  //MaxButtonMenu
  isMultiple = true;
  isPopupVisible = false;
  togglePopup() {
    this.isPopupVisible = !this.isPopupVisible;
  }
  handleSubmitClick(event: any): void {
    console.log('Selected items:', event);
  }
  handleResetClick(event: any): void {
    console.log('Item Reset', event);
  }
  //MaxInputBox
  getInputAddonSuffixData(event: any) {
    console.log(event)

  }

  getInputAddonPreffixData(event: any) {
    console.log(event)

  }

  //MaxTimePicker
  selectedTime: Date | undefined;

  onTimeSelected(time: Date): void {
    this.selectedTime = time;
    console.log('Selected Time:', this.selectedTime);
  }

  //MatTextArea
  rows = '4'
  textAreaLabel = 'Feedback';// It contains a lable text
  appearanceTextArea = 'outline';// outline | fill -it defined field outline border
  textareaFloat = 'always';// always | never - restrict the floating label & lable will be on top border
  getTextAreaData(event: any) {
    console.log(event)
  }

  //MaxTab
  getTabChange(event: Event) {
    console.log('event', event);
  }

  //MatPagination

  getPaginationData(event: any) {
    console.log('pagiantion data', event)
  }

  //MatAccordion
  getAccordionData(event: any) {
    console.log(event);
  }

}
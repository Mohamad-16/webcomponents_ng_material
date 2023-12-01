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
  //MatTabs
  tabVariant = 'accent'  //primary ||accent||warn
  tabs = [
    {
      name: 'My Account',
      routerLink: '',
      icon: 'iconamoon:profile-fill',
      current: false,
      count: '52',
      content: 'In your Google Account, you can see and manage your info, activity, security options, and privacy preferences to make Google work better for you.'
    },
    {
      name: 'Company',
      routerLink: '',
      icon: 'mdi:company',
      current: false,
      count: '4',
      content: 'Personal info. To edit the info that you use on Google services, like your name and photo, sign in to your account. You can also choose what ...'
    },
    {
      name: 'Team Members',
      routerLink: '',
      icon: 'fa:users',
      current: true,
      count: '12',
      content: 'In your Google Account, you can see and manage your info, activity, security options, and privacy preferences to make Google work better for you.'

    },
    {
      name: 'Billing',
      routerLink: '',
      icon: 'medical-icon:i-billing',
      current: false,
      count: '20',
      content: 'Personal info. To edit the info that you use on Google services, like your name and photo, sign in to your account. You can also choose what ...'

    },
  ];

  // MatDropdown data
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
  badgeColor = "accent" //'primary'- Represents the primary color||'accent': Represents the accent color || 'warn': Represents the warn color||'basic': Represents a basic color, which is usually the default color||'primary-contrast': Represents the contrast color for the primary color ||'accent-contrast': Represents the contrast color for the accent color ||'warn-contrast': Represents the contrast color for the warn color.
  //MatRadio
  direction = 'row' //row || column
  inputData = [
    {
      title: 'title',
      description: 'description',
    },
    {
      title: 'name',
      description: 'name',
    },
  ];
  radioVariant: ThemePalette = 'accent'; //'primary' | 'accent' | 'warn'
  radioDisabled !: boolean; //true || false
  radioLabelPosition: any = 'before'; //after || before 
  radioRequired !: boolean; //true || false

  //MatToggle
  color = 'primary' //primary ||accent||warn
  toggleText = 'Toggle'
  toggleChecked = false;
  toggleDisableRipple = false;
  toggleDisabled = false;
  // hideIcon = true;
  id = ''
  toggleLabelPosition: 'before' | 'after' = 'before' //'before' | 'after'
  name = 'Togle Name';
  toggleRequired = true;

  //MatChips
  removable = true;// to remove the chips, true | false
  isCount = true;// defines count value, true | false 
  isImage = true;//defines the chip image visibility, true | false
  fruits = [
    { name: 'Apple', img: 'https://material.angular.io/assets/img/examples/shiba1.jpg', count: 5 },
    { name: 'Lemon', img: 'https://material.angular.io/assets/img/examples/shiba1.jpg', count: 2 },
    { name: 'Lime',img:'https://material.angular.io/assets/img/examples/shiba1.jpg', count: 4 },
    { name: 'Orange', img: 'https://material.angular.io/assets/img/examples/shiba1.jpg', count: 6 },
    { name: 'Banana',img:'https://material.angular.io/assets/img/examples/shiba1.jpg', count: 7 },
  ];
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
  fontStyleOptions = [
    { value: 'first', label: 'Bold', disabled: true, icon: 'format_align_left' },
    { value: 'middle', label: 'Italic', disabled: false, icon: 'format_align_center' },
    { value: 'last', label: 'Underline', disabled: false, icon: 'format_align_right' }
  ];

  onButtonClick(value: string): void {
    console.log(`Button Clicked: ${value}`);
    // Handle the button click event here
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

  //MatToggle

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

  labelPosition = 'after' //after || before
  getCheckBoxEvnt(event: any) {
    console.log(event);
  }
  //MatDatePicker
  getDateEvent(event: any) {
    console.log(event)
  }
  //MatDropdown
  showOptions(event: any) {
    console.log(event);
  }

  //MatInput
  inputType = 'email';// text |  number | email | password -its defines input type
  inputLabel = 'LABEL';// It contains a lable text
  inputPlaceHolder = 'PLACEHOLDER';// It contains a placeholder text
  inputHelpText = '';// It contains extra details about onInput
  appearance = 'outline';// outline | fill -it defined field outline border
  inputFloatLabel = 'always';// always | never - restrict the floating label & lable will be on top border
  inputHint = 'HINT TEXT'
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

  //MatTextArea
  rows = '4'
  textAreaLabel = 'Feedback';// It contains a lable text
  appearanceTextArea = 'outline';// outline | fill -it defined field outline border
  textareaFloat = 'always';// always | never - restrict the floating label & lable will be on top border
  getTextAreaData(event: any) {
    console.log(event)
  }

  //MatTab
  getTabChage(event: Event) {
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
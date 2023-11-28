
import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {STEPPER_GLOBAL_OPTIONS} from '@angular/cdk/stepper';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import { ThemePalette } from '@angular/material/core';

/**
 * @title Stepper that displays errors in the steps
 */
@Component({
  selector: 'MatStepper',
  templateUrl: 'MatStepper.html',
  styleUrls: ['MatStepper.css'],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: {showError: true},
    },
  ],
  standalone: true,
  imports: [
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
})
export class MatStepper implements OnInit {

  @Input()  color: ThemePalette
  @Input() completed: boolean | undefined

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  isLinear:any = false;

  constructor(private _formBuilder: FormBuilder) {}
  ngOnInit(): void {
  console.log(this.isLinear);
  }
}

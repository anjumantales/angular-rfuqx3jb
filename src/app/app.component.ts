import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';

import {
  DropDownFilterSettings,
  KENDO_DROPDOWNS,
} from '@progress/kendo-angular-dropdowns';
import { KENDO_INPUTS } from '@progress/kendo-angular-inputs';
import { KENDO_LABELS } from '@progress/kendo-angular-label';
import { CarSelectorComponent } from './car-selector/car-selector.component';
import { LookupData } from './models/lov.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'my-app',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CarSelectorComponent,
    KENDO_DROPDOWNS,
    KENDO_LABELS,
    KENDO_INPUTS,
    CommonModule,
  ],
  templateUrl: './app.component.html',
  styles: [],
})
export class AppComponent {
  form!: FormGroup;
  lookupData!: LookupData;

  constructor(private fb: FormBuilder) {
    this.initLookupData();
    this.buildForm();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      model: [null], // <--- this will bind to car model (LovItem)
    });
  }

  private initLookupData(): void {
    this.lookupData = {
      carType: [
        { key: 1, code: 'SED', name: 'Sedan', parentKey: 0 },
        { key: 2, code: 'SUV', name: 'SUV', parentKey: 0 },
        { key: 3, code: 'TRK', name: 'Truck', parentKey: 0 },
      ],
      carModel: [
        // Sedan Models
        { key: 101, code: 'SD-A', name: 'Toyota Camry', parentKey: 1 },
        { key: 102, code: 'SD-B', name: 'Honda Accord', parentKey: 1 },

        // SUV Models
        { key: 201, code: 'SV-A', name: 'Toyota Highlander', parentKey: 2 },
        { key: 202, code: 'SV-B', name: 'Honda CR-V', parentKey: 2 },

        // Truck Models
        { key: 301, code: 'TK-A', name: 'Ford F-150', parentKey: 3 },
        { key: 302, code: 'TK-B', name: 'Ram 1500', parentKey: 3 },
      ],
    };
  }

  submit() {
    console.log('Form Value:', this.form.value);
  }
}

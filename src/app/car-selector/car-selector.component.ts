import { Component, Input, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LookupData, LovItem } from '../models/lov.model';
import {
  ComboBoxModule,
  KENDO_DROPDOWNS,
} from '@progress/kendo-angular-dropdowns';

@Component({
  selector: 'app-car-selector',
  standalone: true,
  import: [ComboBoxModule, KENDO_DROPDOWNS],
  templateUrl: './car-selector.component.html',
  styleUrls: ['./car-selector.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CarSelectorComponent),
      multi: true,
    },
  ],
})
export class CarSelectorComponent implements ControlValueAccessor, OnInit {
  @Input() lookupData!: LookupData;

  carTypes: LovItem[] = [];
  carModels: LovItem[] = [];

  selectedCarType: LovItem | null = null;
  selectedCarModel: LovItem | null = null;

  private onChange!: (value: LovItem | null) => void;
  private onTouched!: () => void;
  private isWritingValue = false;

  ngOnInit(): void {
    this.carTypes = this.lookupData.carType;
    this.carModels = this.lookupData.carModel;
  }

  writeValue(value: LovItem | null): void {
    this.isWritingValue = true;

    if (!value) {
      this.selectedCarType = null;
      this.selectedCarModel = null;
      this.isWritingValue = false;
      return;
    }

    // If value is a model, auto-select type
    const parent = this.carTypes.find((t) => t.key === value.parentKey);
    if (parent) {
      this.selectedCarType = parent;
      this.filterModels(parent.key);
      this.selectedCarModel =
        this.carModels.find((m) => m.key === value.key) || null;
    }

    this.isWritingValue = false;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {}

  onCarTypeChange(e: { dataItem: LovItem }) {
    const type = e.dataItem;
    this.selectedCarType = type;

    this.filterModels(type.key);
    this.selectedCarModel = null;
    this.emitValue();
  }

  onCarModelChange(e: { dataItem: LovItem }) {
    const model = e.dataItem;
    this.selectedCarModel = model;

    const parent = this.carTypes.find((t) => t.key === model.parentKey) || null;
    this.selectedCarType = parent;

    if (parent) this.filterModels(parent.key);

    this.emitValue();
  }

  private filterModels(parentKey: number): void {
    this.carModels = this.lookupData.carModel.filter(
      (m) => m.parentKey === parentKey
    );
  }

  private emitValue(): void {
    if (this.onChange) {
      this.onChange(this.selectedCarModel); // output selected model object
    }
  }
}

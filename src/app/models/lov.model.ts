export interface LovItem {
  key: number;
  code: string;
  name: string;
  parentKey: number;
}

export interface LookupData {
  carType: LovItem[];
  carModel: LovItem[];
}

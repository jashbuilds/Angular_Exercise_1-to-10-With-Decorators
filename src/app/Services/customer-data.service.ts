import { Injectable } from '@angular/core';
import { CustomerData } from '../Models/formfields.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerDataService {

  constructor() { }
  
  emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  customerData: CustomerData[] = []
}

import { Component, ViewChild } from '@angular/core';
import { FormFieldsComponent } from '../form-fields/form-fields.component';
import { CustomerDataService } from '../../../Services/customer-data.service';
import { AddressFieldComponent } from '../form-fields/address-field/address-field.component';
import { FormsModule } from '@angular/forms';
import { UnlessDirective } from '../../../Directives/unless.directive';

@Component({
  selector: 'app-customer-data',
  imports: [FormFieldsComponent, AddressFieldComponent, FormsModule, UnlessDirective],
  templateUrl: './customer-data.component.html',
  styleUrl: './customer-data.component.css'
})
export class CustomerDataComponent {

  public filteredCustomerData: any[] = []
  public selectStatus: 'all' | 'active' | 'inactive' = 'all'

  @ViewChild(FormFieldsComponent) formComponent!: FormFieldsComponent;
  @ViewChild(AddressFieldComponent) addressComponent!: AddressFieldComponent;
  currentEditId: number | string | null = null;


  constructor(public customerService: CustomerDataService) {
    this.applyFilter()
  }

  nameEditInput = '';
  emailEditInput = '';
  statusEditInput = 'Active';

  onCustomerAdded() {
    console.log("Customer Added");
    console.log(this.customerService.customerData);
    this.applyFilter()
  }

  onEditCustomer(data: any) {
    this.currentEditId = data.id
    this.nameEditInput = data.name;
    this.emailEditInput = data.email;
    this.statusEditInput = data.status;
    this.addressComponent.cityInput = data.address.city;
    this.addressComponent.stateInput = data.address.state;
    this.addressComponent.pincodeInput = data.address.pincode;
  }

  applyFilter() {
    const status = this.selectStatus.toLowerCase();
    const data = this.customerService.customerData;

    if (status === 'all') {
      this.filteredCustomerData = data;
    } else {
      this.filteredCustomerData = data.filter(c => c.status.toLowerCase() === status);
    }
  }

  onUpdateCustomer() {
    this.customerService.customerData = this.customerService.customerData.map((customer) => {
      if (customer.id === this.currentEditId) {
        
        return {
          ...customer,
          name: this.nameEditInput,
          email: this.emailEditInput,
          address: {
            city: this.addressComponent.cityInput || '',
            state: this.addressComponent.stateInput || '',
            pincode: this.addressComponent.pincodeInput || ''
          },
          status: this.statusEditInput,
        }
      }
      return customer;
    });
    this.applyFilter()
  }

  sortState: 'none' | 'asc' | 'desc' = 'none';

  sortByName() {
    const data = [...this.customerService.customerData];
    if (this.sortState === 'asc') {
      data.sort((a, b) => b.name.localeCompare(a.name));
      this.sortState = 'desc';
    } else {
      data.sort((a, b) => a.name.localeCompare(b.name));
      this.sortState = 'asc';
    }
    this.customerService.customerData = data;
    this.applyFilter()
  }

  filterByStatus() {
    this.applyFilter()
  }
}

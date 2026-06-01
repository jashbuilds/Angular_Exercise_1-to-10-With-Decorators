import { Component, ViewChild } from '@angular/core';
import { FormFieldsComponent } from '../form-fields/form-fields.component';
import { CustomerDataService } from '../../../Services/customer-data.service';
import { AddressFieldComponent } from '../form-fields/address-field/address-field.component';
import { FormsModule } from '@angular/forms';
import { UnlessDirective } from '../../../Directives/unless.directive';
import { TooltipDirective } from "../../../Directives/tooltip.directive";
import { CustomerData } from '../../../Models/formfields.model';
declare const bootstrap: any;

@Component({
  selector: 'app-customer-data',
  imports: [FormFieldsComponent, FormsModule, UnlessDirective, TooltipDirective],
  templateUrl: './customer-data.component.html',
  styleUrl: './customer-data.component.css'
})
export class CustomerDataComponent {

  public filteredCustomerData: CustomerData[] = []
  public selectStatus: 'all' | 'active' | 'inactive' = 'all'

  @ViewChild(FormFieldsComponent) formComponent!: FormFieldsComponent;
  @ViewChild(AddressFieldComponent) addressComponent!: AddressFieldComponent;
  currentEditId: number | string | null = null;


  constructor(public customerService: CustomerDataService) {
    this.applyFilter()
  }

  onCustomerAdded() {
    console.log(this.customerService.customerData);
    this.applyFilter()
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

  setCurrentEditData(id: number) {
    const customer = this.customerService.customerData.find(c => c.id === id);
    const childForm = this.formComponent;

    if (customer && childForm) {

      childForm.isEditMode = true
      childForm.editingId = id;

      childForm.formInputFields = {
        name: customer.name,
        email: customer.email,
        status: customer.status
      };

      childForm.addressField.addressInputFields = ({
        city: customer.address.city,
        state: customer.address.state,
        pincode: customer.address.pincode
      });

      const modalEl = document.getElementById('formInputModal');
      if (modalEl) {
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
      }
    }
  }

  sortState: 'none' | 'asc' | 'desc' = 'none';

  sortByName() {
    const data = [...this.customerService.customerData];
    if (this.sortState !== 'none') {
      data.sort((a, b) => {
        return this.sortState === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
      });
    }

    this.customerService.customerData = data;
    this.applyFilter()
  }

  filterByStatus() {
    this.applyFilter()
  }
}

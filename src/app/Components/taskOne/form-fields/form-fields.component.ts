import { AfterViewInit, Component, ElementRef, inject, output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AddressFieldComponent } from "./address-field/address-field.component";
import { CharsOnlyDirective } from '../../../Directives/chars-only.directive';
import { CustomerDataService } from '../../../Services/customer-data.service';

@Component({
  selector: 'app-form-fields',
  imports: [FormsModule, AddressFieldComponent, CharsOnlyDirective],
  templateUrl: './form-fields.component.html',
  styleUrl: './form-fields.component.css'
})
export class FormFieldsComponent implements AfterViewInit {
  @ViewChild('formInputModal') formModal!: ElementRef;
  @ViewChild(AddressFieldComponent) addressField!: AddressFieldComponent;

  regExp = /^\d+$/

  @ViewChild(NgForm) ngForm!: NgForm;

  private customerDataService = inject(CustomerDataService);

  ngAfterViewInit() {
    const modalEl = this.formModal?.nativeElement;
    if (modalEl) {
      modalEl.addEventListener('hidden.bs.modal', () => {
        this.onModalClose();
      });
    }
  }

  nameInput = ''
  emailInput = ''
  statusInput = 'Active'

  dataAdded = output()

  onSubmit(form: NgForm) {

    this.customerDataService.customerData = this.customerDataService.customerData.concat({
      id: Date.now(),
      name: this.nameInput,
      email: this.emailInput,
      address: {
        city: this.addressField?.cityInput || '',
        state: this.addressField?.stateInput || '',
        pincode: this.addressField?.pincodeInput || ''
      },
      status: this.statusInput,
    });
    this.dataAdded.emit();
    form.resetForm();
  }

  onModalClose() {
    this.ngForm?.resetForm();
    this.nameInput = ''
    this.emailInput = ''
    this.addressField.cityInput = ''
    this.addressField.stateInput = ''
    this.addressField.pincodeInput = null
  }

  isEmailValid() {
    const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegExp.test(this.emailInput);
  }

}

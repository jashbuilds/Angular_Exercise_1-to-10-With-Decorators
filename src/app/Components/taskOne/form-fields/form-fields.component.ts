import { AfterViewInit, Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AddressFieldComponent } from "./address-field/address-field.component";
import { CharsOnlyDirective } from '../../../Directives/chars-only.directive';
import { CustomerDataService } from '../../../Services/customer-data.service';
import { formInputFields } from '../../../Models/formfields.model';

@Component({
  selector: 'app-form-fields',
  imports: [FormsModule, AddressFieldComponent, CharsOnlyDirective],
  templateUrl: './form-fields.component.html',
  styleUrl: './form-fields.component.css'
})
export class FormFieldsComponent implements AfterViewInit {

  constructor(public customerDataService: CustomerDataService) { }

  @ViewChild('formInputModal') formModal!: ElementRef;
  @ViewChild(AddressFieldComponent) addressField!: AddressFieldComponent;
  @Output() dataSaved = new EventEmitter<void>();

  @ViewChild(NgForm) ngForm!: NgForm;

  ngAfterViewInit() {
    const modalEl = this.formModal?.nativeElement;
    if (modalEl) {
      modalEl.addEventListener('hidden.bs.modal', () => {
        this.onModalClose();
      });
    }
  }

  onModalClose() {
    this.ngForm?.resetForm({
      name: '',
      email: '',
      status: 'Active'
    });
    this.formInputFields.name = ''
    this.formInputFields.email = ''
    this.addressField.addressInputFields.city = ''
    this.addressField.addressInputFields.state = ''
    this.addressField.addressInputFields.pincode = ''
  }

  isEmailValid() {
    return this.customerDataService.emailRegExp.test(this.formInputFields.email);
  }

  formInputFields: formInputFields = {
    name: '',
    email: '',
    status: 'Active'
  }

  isFormValid() {
    return (
      this.formInputFields.name !== '' &&
      this.formInputFields.email !== '' &&
      this.isEmailValid() &&
      this.formInputFields.status !== '' &&
      this.addressField?.addressInputFields.city !== '' &&
      this.addressField?.addressInputFields.state !== '' &&
      this.addressField?.addressInputFields.pincode !== ''
    )
  }

  isEditMode = false
  editingId: number | null = null

  handleFormSubmit(form: NgForm) {
    if (!this.isFormValid()) return;

    const currentFields = this.formInputFields;
    const addressFields = this.addressField?.addressInputFields;

    const customerObj = {
      name: currentFields.name,
      email: currentFields.email,
      address: {
        city: addressFields?.city || '',
        state: addressFields?.state || '',
        pincode: addressFields?.pincode || ''
      },
      status: currentFields.status,
    };

    if (this.isEditMode) {
      this.customerDataService.customerData = this.customerDataService.customerData.map(customer => {
        if (customer.id === this.editingId) {
          return { ...customerObj, id: this.editingId };
        }
        return customer;
      });
    } else {
      this.customerDataService.customerData = this.customerDataService.customerData.concat([
        { ...customerObj, id: Date.now() }
      ]);
    }

    form.resetForm();
    this.isEditMode = false;
    this.editingId = null;
    this.dataSaved.emit();
  }

}

import { Component, signal } from '@angular/core';
import { FormsModule, ControlContainer, NgForm } from '@angular/forms';
import { CharsOnlyDirective } from '../../../../Directives/chars-only.directive';
import { addressInputFields } from '../../../../Models/formfields.model';

@Component({
  selector: 'app-address-field',
  imports: [FormsModule, CharsOnlyDirective],
  templateUrl: './address-field.component.html',
  styleUrl: './address-field.component.css',
  viewProviders: [{ provide: ControlContainer, useExisting: NgForm }]
})
export class AddressFieldComponent {

  addressInputFields: addressInputFields = {
    city: '',
    state: '',
    pincode: ''
  }

  isAddressValid() {
    return this.addressInputFields.city !== '' && this.addressInputFields.state !== '' && this.addressInputFields.pincode !== null && this.addressInputFields.pincode !== '';
  }

  preventChars(event: KeyboardEvent) {
    if (/^\d+$/.test(event.key)) {
      return;
    }
    event.preventDefault();
  }

}

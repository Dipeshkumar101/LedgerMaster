import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-create-party',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-party.html',
  styleUrl: './create-party.css'
})
export class CreateParty {

  private API_URL = 'http://localhost:6100/createParty';

  partyDetail = new FormGroup({
    partyname: new FormControl('', Validators.required),
    type: new FormControl('', Validators.required), // customer | supplier
    openingBalance: new FormControl(0),
    address: new FormControl(''),
    state: new FormControl(''),
    isGst: new FormControl('Unregistered', Validators.required),
    GSTIN: new FormControl(''),
    mobile: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]),
    openingType: new FormControl('') // Dr / Cr
  });

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  // 🔹 CREATE PARTY
  createParty() {

    console.log('Form Status:', this.partyDetail.status);
    console.log('Raw Form Value:', this.partyDetail.value);

    if (this.partyDetail.invalid) {
      console.warn('Form is INVALID');
      this.partyDetail.markAllAsTouched();
      return;
    }

    const form = this.partyDetail.value;

    // 🔹 Map form → backend payload
    // const payload = {
    //   name: form.partyname,
    //   gstNumber: form.isGst === 'Registered' ? form.GSTIN : null,
    //   openingBalance: form.openingBalance || 0,
    //   address: form.address,
    //   mobileNumber: form.mobile,
    //   category: form.type, // customer | supplier
    //   gender: 'male' // static for now
    // };
const payload = {
  name: form.partyname,
  mobileNumber: form.mobile,
  openingBalance: form.openingBalance,
  category: form.type // customer | supplier
};

    console.log('Payload sent to API:', payload);

    // 🔹 API CALL
    this.http.post(this.API_URL, payload).subscribe({
      next: (res) => {
        console.log('API Response:', res);
        alert('Party created successfully');

        // reset form
        this.partyDetail.reset({
          openingBalance: 0,
          isGst: 'Unregistered'
        });

        // optional navigation
        // this.router.navigate(['/parties']);
      },
      error: (err) => {
        console.error('API Error:', err);
        alert(err.error?.message || 'Something went wrong');
      }
    });
  }

  goToCreateParty() {
    this.router.navigate(['/create-party']);
  }

  get showGstField(): boolean {
    return this.partyDetail.get('isGst')?.value === 'Registered';
  }
}

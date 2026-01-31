// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-create-party',
//   imports: [],
//   templateUrl: './create-party.html',
//   styleUrl: './create-party.css',
// })
// export class CreateParty {

// }



import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-party',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-party.html',
  styleUrl: './create-party.css'
})
export class CreateParty {
  [x: string]: any;
  partyDetail = new FormGroup({
    partyname: new FormControl('', Validators.required),
    type: new FormControl('', Validators.required),
    openingBalance: new FormControl(''),
    address: new FormControl(''),
    state: new FormControl(''),
    isGst: new FormControl('Unregisterde', Validators.required),
    GSTIN: new FormControl(''), // Conditionally required
    mobile: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{10}$')]),
    openingType: new FormControl()
  });

  constructor( private router: Router,) { }

  // ngOnInit() {
  //   const partyToEdit = this.party.partyToEdit;
  //   if (partyToEdit) {
  //     this.partyDetail.patchValue(partyToEdit);
  //   }

  //   // Conditionally validate GSTIN if GST is "registered"
  //   this.partyDetail.get('isGst')?.valueChanges.subscribe(value => {
  //     const gstinControl = this.partyDetail.get('GSTIN');
  //     if (value === 'registered') {
  //       gstinControl?.setValidators([Validators.required]);
  //     } else {
  //       gstinControl?.clearValidators();
  //       gstinControl?.setValue('');
  //     }
  //     gstinControl?.updateValueAndValidity();
  //   });
  // }

  createParty() {
    // if (this.partyDetail.invalid) {
    //   this.partyDetail.markAllAsTouched();
    //   return;
    // }

    // // this.sendPartyDetails();
    // this.partyDetail.reset({ isGst: 'Unregisterde' });
  }

  // sendPartyDetails() {
  //   const data = this.partyDetail.value;

  //   if (this.party.editIndex >= 0) {
  //     this.party.partiesdetails[this.party.editIndex] = data;
  //     this.party.editIndex = -1;
  //     this.party.partyToEdit = null;
  //   } else {
  //     this.party.partiesdetails.push(data);
  //     console.log(this.party.partiesdetails,"partydetails........");
      
  //   }
  // }
  goToCreateParty(){
    console.log("create party called");
    
     this.router.navigate(['/create-party']);

  }
  get showGstField(): boolean {
    return this.partyDetail.get('isGst')?.value === 'registered';
  }
}

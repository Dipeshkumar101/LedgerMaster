// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-items',
//   imports: [],
//   templateUrl: './items.html',
//   styleUrl: './items.css',
// })
// export class Items {

// }

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
// import { ItemsData } from '../services/items-data';
// import { SharedData } from '../services/shared-data';

@Component({
  selector: 'app-items',
  imports: [CommonModule, FormsModule],
  templateUrl: './items.html',
  styleUrl: './items.css'
})
export class Items {
  isEditMode: boolean= false;
  constructor(private router: Router){

  }
items:any[] =[];

// const data = this.partydataservice.partiesdetails;
    
//     if (data && data.length > 0) {
//       this.parties = [...data];
//       this.partyArrayLength = this.parties.length;
     
//     }
//   }.
itemGroup :any =[];

ngOnInit(){
  // const data = this.item.itemdataArray;
  // this.items = [...data]
  this.originalItems = [...this.items];
  console.log("called");
  
  console.log(this.items, "items");

  

// this.itemGroupData.data$.subscribe(data => {
//     console.log('Received data:', data); 
//     // this.itemGroup.push(data) // ['Default Item 1', 'Default Item 2', 'New Item from Component A']
//     this.itemGroup = [...data];
//     console.log(this.itemGroup, "itemgroup");
    
//   });


  
}
filteredItems :any =[];
searchTerm: string = '';
filterItems() {
  const term = this.searchTerm.toLowerCase();
  this.items = this.originalItems.filter(item =>
    item.itemName.toLowerCase().includes(term)
  );
}

// gotoEditItem(event: Event) {
//   const isChecked = (event.target as HTMLInputElement).checked;
//   console.log('Checkbox is checked:', isChecked);

//   if (isChecked) {
//     this.router.navigate(['add-item'])
//   }
// }


gotoEditItem(event: Event, item: any) {
  const isChecked = (event.target as HTMLInputElement).checked;
  console.log('Checkbox is checked:', isChecked);

  if (isChecked) {
    this.router.navigate(['add-item'], {
      state: { data: item }
    });
  }
}



// filterByGroup(event: Event) {
//   const selectedGroup = (event.target as HTMLSelectElement).value;
// console.log(selectedGroup, "selectedGroup");

//   if (selectedGroup) {
//     this.filteredItems = this.items.filter(item => item.itemGroup.toLowerCase() === selectedGroup);
//     console.log("selectedGroup if", this.filteredItems);
//     this.items = [...this.filteredItems];
    
//   } else {
//     this.items = [...this.items]; 
//     console.log("selectedGroup else", this.filteredItems);// Show all if none selected
//   }
// }
originalItems: any[] = []; 
// filterByGroup(event: Event) {
//   const selectedGroup = (event.target as HTMLSelectElement).value;
//   console.log(selectedGroup, "selectedGroup");

//   if (selectedGroup) {
//     // Filter from originalItems to avoid stacking filters
//     this.filteredItems = this.items.filter(
//       item => item.itemGroup.toLowerCase() === selectedGroup.toLowerCase()
//     );
//     console.log("Filtered Items (if):", this.filteredItems);

//     this.items = [...this.filteredItems];
//   } else {
//     // Reset to original full list
//     this.items = [...this.items];
//     console.log("Filtered Items (else):", this.items);
//   }
// }

filterByGroup(event: Event) {
  const selectedGroup = (event.target as HTMLSelectElement).value.trim();
  console.log(selectedGroup, "selectedGroup");

  if (selectedGroup && selectedGroup!='all') {
    this.filteredItems = this.originalItems.filter(
      item => item.itemGroup.toLowerCase() === selectedGroup.toLowerCase()
    );
    this.items = [...this.filteredItems];
    console.log("Filtered:", this.items);
  } else {
    this.items = [...this.originalItems];
    console.log("Reset to all items:", this.items);
  }
}
  goToAddItem(){
 this.router.navigate(['/add-item']);
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    console.log(this.isEditMode, "isEditMode");
  }

}

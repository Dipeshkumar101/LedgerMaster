import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Party } from '../services/party';

@Component({
  selector: 'app-parties',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parties.html',
  styleUrl: './parties.css'
})
export class Parties {
  parties: any[] = [];
  selectedType: string = 'all';
  loading = true;
  // get filteredParties() {
  //   if (!this.selectedType || this.selectedType.toLowerCase() === 'all') {
  //     return this.parties;
  //   }

  //   return this.parties.filter(p =>
  //     p.type?.trim().toLowerCase() === this.selectedType.toLowerCase()
  //   );
  // }
  constructor(private partyService: Party) {}

  

  ngOnInit() {
    console.log("parties called");
    this.partyService.getParties().subscribe({
      next: (data) => {
        this.parties = data;
        this.loading = false;
        console.log(this.parties, "parties from api");
        
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
  goToCreateParty(){

  }


  

  
}

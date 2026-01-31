import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Party } from '../services/party';
import { Router } from '@angular/router';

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

  constructor( private partyService: Party, private router: Router ) {}

//  for filter parties
  get filteredParties() {
    if (!this.selectedType || this.selectedType.toLowerCase() === 'all') {
      return this.parties;
    }
    return this.parties.filter(p =>
      p.type?.trim().toLowerCase() === this.selectedType.toLowerCase()
    );
  }

  ngOnInit() {
      this.partyService.getParties().subscribe({
      next: (data) => {
        this.parties = data;
        this.loading = false;
        
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
   goToCreateParty() {
    this.router.navigate(['/parties/createParty']);
  }

}

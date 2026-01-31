
import { Routes } from '@angular/router';
import { Parties } from './parties/parties';
import { Dashbaord } from './dashbaord/dashbaord';
import { Items } from './items/items';
import { CreateParty } from './create-party/create-party';

export const routes: Routes = [
  {path:'', component:Dashbaord, pathMatch:"full"},
  {path:'dashboard', component:Dashbaord, pathMatch:"full"},
  { path: 'parties', component: Parties },
  {path:'parties/createParty', component:CreateParty},
  
  { path: 'items', component: Items },
];

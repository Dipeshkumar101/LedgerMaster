
import { Routes } from '@angular/router';
import { Parties } from './parties/parties';
import { Dashbaord } from './dashbaord/dashbaord';
import { Items } from './items/items';

export const routes: Routes = [
  {path:'', component:Dashbaord, pathMatch:"full"},
  {path:'dashboard', component:Dashbaord, pathMatch:"full"},
  { path: 'parties', component: Parties },
  { path: 'items', component: Items },
];

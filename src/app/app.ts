import { Component, signal } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Dashbaord } from './dashbaord/dashbaord';
import { SideNav } from './side-nav/side-nav';
// import { SideBar } from './side-bar/side-bar';

@Component({
  selector: 'app-root',
  standalone: true,   
  imports: [ RouterModule, SideNav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
[x: string]: any;
  protected readonly title = signal('ledgerMaster');
}

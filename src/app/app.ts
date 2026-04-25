import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 1. Corrected imports pointing to your exact files
import { Topbar } from "./core/layout/topbar/topbar";
import { SidebarComponent } from "./core/layout/sidebar/sidebar";

@Component({
  selector: 'app-root',
  standalone: true, // Make sure this is here!
  // 2. Only include the actual component classes here
  imports: [RouterOutlet, Topbar, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('soutenance-frontend');
}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  menuItems = [
    { name: 'Dashboard', icon: '📊', route: '/dashboard' },
    { name: 'Entry', icon: '💸', route: '/entry' },
    { name: 'Reports', icon: '📈', route: '/reports' }
  ]
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateEntry } from './create-account/create-entry';

@Component({
  selector: 'app-accounts',
  imports: [CommonModule, CreateEntry, FormsModule],
  templateUrl: './entry.html',
  styleUrl: './entry.css'
})
export class Entry {
  showModal = false;
  filterType = 'All';
  accountTypes = ['All', 'Cash In', 'Cash Out'];

  entries = [
    { date: 'Sep 10, 2025', particulars: 'Rice', paymentType: 'Cash', type: "Cash In", amount: 200, showActions: false },
    { date: 'Sep 10, 2025', particulars: 'Broast Chicken', paymentType: 'Bank', type: "Cash Out", amount: 2000, showActions: false },
    { date: 'Sep 10, 2025', particulars: 'Salary', paymentType: 'Bank', type: "Cash Out", amount: 25000, showActions: false },
    { date: 'Sep 10, 2025', particulars: 'Iron', paymentType: 'Cash', type: "Cash Out", amount: 2900, showActions: false },
    { date: 'Sep 10, 2025', particulars: 'Anything', paymentType: 'Bank', type: "Cash In", amount: 25000, showActions: false },
  ];

  get filteredEntries() {
    if (this.filterType === 'All') return this.entries;
    return this.entries.filter(e => e.type === this.filterType);
  }

  openModal() { this.showModal = true; }
  closeModal() { this.showModal = false; }

  addEntry(entryData: any) {
    const newEntry = {
      ...entryData,
      date: new Date().toLocaleDateString(),
      showActions: false
    };
    this.entries.push(newEntry);
    this.showModal = false;
  }

  saveAndNew(entryData: any) {
    const newEntry = {
      ...entryData,
      date: new Date().toLocaleDateString(),
      showActions: false
    };
    this.entries.push(newEntry);
  }

  deleteEntry(index: number) {
    this.entries.splice(index, 1);
  }
}

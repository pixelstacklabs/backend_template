import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-entry',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create-entry.html',
  styleUrls: ['./create-entry.css']
})
export class CreateEntry {
  @Input() show = false;
  @Output() save = new EventEmitter<any>();
  @Output() saveAndNew = new EventEmitter<any>(); // New event for save and new
  @Output() close = new EventEmitter<void>();

  entryForm: FormGroup;
  filteredParticulars: string[] = [];

  // Dummy particulars for now
  dummyParticulars: string[] = [
    'Broast',
    'Rice',
    'Salary',
    'Iron'
  ];

  constructor(private fb: FormBuilder) {
    this.entryForm = this.fb.group({
      date: [this.getToday(), Validators.required],
      paymentType: ['Cash', Validators.required],
      type: ['Cash In', Validators.required],
      particulars: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(1)]],
    });

    // Initialize filtered particulars with dummy list
    this.filteredParticulars = [...this.dummyParticulars];
  }

  private getToday(): string {
    const today = new Date();
    return today.toISOString().split('T')[0]; // format: YYYY-MM-DD
  }

  onSearchParticular(event: Event) {
    const value = (event.target as HTMLInputElement).value.toLowerCase();
    if (value) {
      this.filteredParticulars = this.dummyParticulars.filter(p =>
        p.toLowerCase().includes(value)
      );
    } else {
      this.filteredParticulars = [];
    }
  }

  selectParticular(p: string) {
    this.entryForm.patchValue({ particulars: p });
    // Hide dropdown after selecting
    this.filteredParticulars = [];
  }

  onSave() {
    if (this.entryForm.valid) {
      this.save.emit(this.entryForm.value);
      this.entryForm.reset({
        date: this.getToday(),
        paymentType: 'Cash',
        type: 'Cash In',
        particulars: '',
        amount: null
      });
      this.onClose();
    } else {
      this.entryForm.markAllAsTouched();
    }
  }

  onSaveAndNew() {
    if (this.entryForm.valid) {
      this.saveAndNew.emit(this.entryForm.value);
      // Reset form but keep modal open
      this.entryForm.reset({
        date: this.getToday(),
        paymentType: 'Cash',
        type: 'Cash In',
        particulars: '',
        amount: null
      });
      // Reset filtered particulars
      this.filteredParticulars = [...this.dummyParticulars];
    } else {
      this.entryForm.markAllAsTouched();
    }
  }

  onClose() {
    this.entryForm.reset({
      date: this.getToday(),
      paymentType: 'Cash',
      type: 'Cash In',
      particulars: '',
      amount: null
    });
    this.filteredParticulars = [...this.dummyParticulars];
    this.close.emit();
  }
}
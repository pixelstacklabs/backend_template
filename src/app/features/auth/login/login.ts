import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(private router: Router) { }

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', form.value);
      // handle login here
    }
    this.router.navigate(['/dashboard']);
  }
}

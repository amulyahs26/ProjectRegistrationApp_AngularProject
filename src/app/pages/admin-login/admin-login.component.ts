import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-admin-login',
  imports: [FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  admin = {
    username: '',
    password: ''
  };

  constructor(private router: Router) {}

  login() {
    if (this.admin.username === 'admin' && this.admin.password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      this.router.navigate(['/admindashboard']);
    } else {
      alert('Invalid Admin Credentials');
    }
  }
}

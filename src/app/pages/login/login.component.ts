import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Router} from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    userId: '',
    password: ''
  };

  constructor(private router: Router) {}

  login() {
    const storedUser = localStorage.getItem(this.credentials.userId);
    
    if (!storedUser) {
      alert('User ID not found');
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.password === this.credentials.password) {
      alert('Login Successful!');
      
      // STORE ONLY USER ID for dashboard
      localStorage.setItem('currentUserId', this.credentials.userId);

      this.router.navigate(['/submitProjects']);  // or '/dashboard'
    } else {
      alert('Invalid Password');
    }
  }
}

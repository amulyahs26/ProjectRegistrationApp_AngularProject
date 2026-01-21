import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Router, RouterLink} from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
   states: string[] = [
    'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
    'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand',
    'Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur',
    'Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan',
    'Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
    'Uttarakhand','West Bengal','Delhi','Jammu and Kashmir',
    'Ladakh','Puducherry'
  ];

  teamCount = 1; // INCLUDING team head
  teamMembers: string[] = []; // ONLY other members
  selectedCompetition = '';
  competitions: any[] = [];
  student = {
    teamHeadName: '',
    email: '',
    state: '',
    district: '',
    college: '',
    password: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Load ONLY active competitions created in admin dashboard from localStorage
    const data = localStorage.getItem('competitions');
    const allCompetitions = data ? JSON.parse(data) : [];

    const today = new Date();
    this.competitions = allCompetitions.filter((c: any) => {
      if (!c.endDate) {
        return true;
      }
      const end = new Date(c.endDate);
      return end >= new Date(today.toDateString());
    });
  }

  onTeamCountChange() {
    // total members - 1 (team head)
    const otherMembers = this.teamCount - 1;
    this.teamMembers = Array(otherMembers).fill('');
  }

  trackByIndex(index: number): number {
  return index;
  }

  generateUserId(): string {
    return 'STU' + Math.floor(100000 + Math.random() * 900000);
  }

  register() {
  // basic safety check in case browser validation is bypassed
  if (!this.selectedCompetition) {
    alert('Please select an active competition.');
    return;
  }

  const userId = this.generateUserId();

  const userData = {
    userId,
    ...this.student,
    teamCount: this.teamCount,
    teamHead: this.student.teamHeadName,
    otherMembers: this.teamMembers
  };

  // Save student registration
  localStorage.setItem(userId, JSON.stringify(userData));

  // ✅ Redirect to submit project ONLY
  this.router.navigate(['/submitProjects'], {
    queryParams: {
      userId: userId,
      competition: this.selectedCompetition, // MUST come from UI
      teamHead: this.student.teamHeadName,
      college: this.student.college
    }
  });

  alert(`Registration Successful!\nUser ID: ${userId}`);
}

}

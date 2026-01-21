import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  student: any = null;
  submittedProjects: any[] = [];
  welcomeMessage: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadStudent();
    this.loadProjects();
  }

  loadStudent() {
    const userId = localStorage.getItem('currentUserId');
    if (!userId) {
      this.router.navigate(['/login']);
      return;
    }

    const studentData = localStorage.getItem(userId);
    if (studentData) {
      this.student = JSON.parse(studentData);
      this.welcomeMessage = `Welcome back, ${this.student.teamHeadName}!`;
    }
  }

  loadProjects() {
    // Fetch all projects submitted by this student (team head)
    this.submittedProjects = [];
    const userId = localStorage.getItem('currentUserId');
    for (let key in localStorage) {
      if (key.startsWith('STU')) {
        const project = JSON.parse(localStorage.getItem(key)!);
        if (project.teamHeadName === this.student.teamHeadName) {
          this.submittedProjects.push(project);
        }
      }
    }
  }

  countSubmittedProjects() {
    return this.submittedProjects.length;
  }

  countPendingReviews() {
    return this.submittedProjects.filter(p => p.status !== 'Evaluated').length;
  }

  upcomingCompetitions() {
    // Placeholder static value for demo
    return 2;
  }

  achievements() {
    // Placeholder static value for demo
    return this.submittedProjects.filter(p => p.status === 'Evaluated' && p.marks >= 80).length;
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-submit-project',
  imports: [FormsModule,CommonModule],
  templateUrl: './submit-project.component.html',
  styleUrl: './submit-project.component.css'
})
export class SubmitProjectComponent {
  competitions: any[] = [];
  selectedCompetition = '';
  project: any = {
    competitionName: '',
    projectTitle: '',
    domain: '',
    teamHead: '',
    college: '',
    // store as a comma‑separated string for the textarea
    otherMembers: '',
    email: '',
    state: '',
    district: '',
    teamCount: 1,
    registrationId: '',
    abstract: '',
    marks: 0,
    status: 'Submitted'
  };

  registrationUserId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.loadCompetitions();

    // Read data coming from registration / other pages
    this.route.queryParams.subscribe(params => {
      const competition = params['competition'] || '';
      const teamHead = params['teamHead'] || '';
      const college = params['college'] || '';

      // Prefer explicit userId from query params; fall back to logged-in user
      const qpUserId = params['userId'] || null;
      const currentUserId = localStorage.getItem('currentUserId');
      const userId = qpUserId || currentUserId || null;

      // Fill project fields so the template can display them
      this.project.competitionName = competition || this.project.competitionName;
      this.selectedCompetition = competition || this.selectedCompetition;
      this.project.teamHead = teamHead;
      this.project.college = college;

      // If we have a userId, try to load team members from registration data
      if (userId) {
        this.registrationUserId = userId;
        const stored = localStorage.getItem(userId);
        if (stored) {
          try {
            const userData = JSON.parse(stored);

            // copy common registration details
            this.project.email = userData.email || '';
            this.project.state = userData.state || '';
            this.project.district = userData.district || '';
            this.project.teamCount = userData.teamCount || 1;
            this.project.registrationId = userId;

            if (Array.isArray(userData.otherMembers) && userData.otherMembers.length) {
              this.project.otherMembers = userData.otherMembers.join(', ');
            }
          } catch {
            // ignore malformed data
          }
        }
      }
    });
  }

  loadCompetitions(): void {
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

  submitProject(): void {
    // keep competitionName in sync with the selected value in the dropdown
    this.project.competitionName = this.selectedCompetition || this.project.competitionName;

    if (!this.project.competitionName) {
      alert('Please select a competition');
      return;
    }

    if (!this.project.projectTitle || !this.project.domain || !this.project.abstract) {
      alert('Please enter project title, abstract and select domain.');
      return;
    }

    // Ensure this project is linked to a registered team
    if (!this.project.registrationId) {
      alert('This project is not linked to any registered team.\nPlease register your team first, then use the "Submit Project" button from the registration flow.');
      return;
    }

    const id = 'PRJ-' + Date.now();
    localStorage.setItem(id, JSON.stringify(this.project));

    alert('Project submitted successfully!');
  }
}

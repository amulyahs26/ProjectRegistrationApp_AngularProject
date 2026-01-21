import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dasboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-dasboard.component.html',
  styleUrl: './admin-dasboard.component.css'
})
export class AdminDasboardComponent implements OnInit {
  // ===== COMPETITIONS =====
  competition = {
    name: '',
    prize: '',
    startDate: '',
    endDate: ''
  };

  competitions: any[] = [];

  // ===== PROJECTS =====
  projects: any[] = [];
  selectedCompetition = '';
  filteredProjects: any[] = [];
  evaluationCompetition = '';
  evaluationProjects: any[] = [];

  // ===== WINNERS =====
  winners: any[] = [];
  winnersFilter: 'all' | '6m' | 'year' = 'all';
  filteredWinners: any[] = [];

  ngOnInit() {
    this.loadCompetitions();
    this.loadProjects();
    this.loadWinners();
  }

  /* ================= COMPETITIONS ================= */

  addCompetition() {
    this.competitions.push({ ...this.competition });
    localStorage.setItem('competitions', JSON.stringify(this.competitions));
    this.competition = { name: '', prize: '', startDate: '', endDate: '' };
  }

  loadCompetitions() {
    this.competitions =
      JSON.parse(localStorage.getItem('competitions') || '[]');
  }

  /* ================= PROJECTS ================= */

  loadProjects() {
    this.projects = [];
    for (let key in localStorage) {
      if (key.startsWith('PRJ-')) {
        const raw = localStorage.getItem(key);
        if (!raw) {
          continue;
        }
        const project = JSON.parse(raw);

        // backfill common registration details if needed (abstract now only lives on project)
        if (project.registrationId) {
          const regRaw = localStorage.getItem(project.registrationId);
          if (regRaw) {
            try {
              const reg = JSON.parse(regRaw);
              project.teamHead = project.teamHead || reg.teamHead || reg.teamHeadName || '';
              project.college = project.college || reg.college || '';
              project.email = project.email || reg.email || '';
              project.state = project.state || reg.state || '';
              project.district = project.district || reg.district || '';
              project.teamCount = project.teamCount || reg.teamCount || 1;
              if (!project.otherMembers && Array.isArray(reg.otherMembers) && reg.otherMembers.length) {
                project.otherMembers = reg.otherMembers.join(', ');
              }
            } catch {
              // ignore malformed registration data
            }
          }
        }

        project.status = project.status || 'Pending';
        project.marks = project.marks || '';
        project.remarks = project.remarks || '';
        project.userId = key;
        this.projects.push(project);
      }
    }

    // initialise evaluation list sorted by marks (all competitions)
    this.filterEvaluationProjects();
  }

  filterProjects() {
    this.filteredProjects = this.projects
      .filter(p =>
        p.competitionName === this.selectedCompetition
      )
      .sort((a, b) => (b.marks || 0) - (a.marks || 0));
  }

  filterEvaluationProjects() {
    this.evaluationProjects = this.projects
      .filter(p =>
        !this.evaluationCompetition || p.competitionName === this.evaluationCompetition
      )
      .sort((a, b) => (b.marks || 0) - (a.marks || 0));
  }

  saveReview(project: any) {
    project.status = 'Evaluated';
    localStorage.setItem(project.userId, JSON.stringify(project));

     // re-sort evaluation list and winner list when marks/status change
     this.filterEvaluationProjects();
     this.filterProjects();

    alert('Review Saved');
  }

  /* ================= WINNERS ================= */

  announceWinner(project: any) {
    // Ensure only one winner per competition
    const alreadyHasWinner = this.winners.some(
      w => w.competitionName === project.competitionName
    );

    if (alreadyHasWinner) {
      alert('A winner has already been announced for this competition.');
      return;
    }

    project.status = 'Winner';
    localStorage.setItem(project.userId, JSON.stringify(project));

    const winnerData = {
      competitionName: project.competitionName,
      teamHead: project.teamHead,
      projectTitle: project.projectTitle,
      domain: project.domain,
      marks: project.marks,
      announcedOn: new Date().toLocaleDateString()
    };

    this.winners.unshift(winnerData);
    localStorage.setItem('winners', JSON.stringify(this.winners));

    this.updateWinnersView();
    this.filterProjects();
    alert('Winner Announced Successfully!');
  }

  loadWinners() {
    this.winners =
      JSON.parse(localStorage.getItem('winners') || '[]');
    this.updateWinnersView();
  }

  clearWinners() {
    const confirmClear = confirm('Are you sure you want to clear all announced winners?');
    if (!confirmClear) {
      return;
    }

    this.winners = [];
    localStorage.removeItem('winners');
    this.updateWinnersView();
  }

  updateWinnersView() {
    const now = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(now.getMonth() - 6);
    const currentYear = now.getFullYear();

    let list = [...this.winners];

    list = list.filter(w => {
      // Try to parse announcedOn; if it fails, keep the record for safety
      const date = new Date(w.announcedOn);
      if (isNaN(date.getTime())) {
        return true;
      }

      if (this.winnersFilter === '6m') {
        return date >= sixMonthsAgo;
      }

      if (this.winnersFilter === 'year') {
        return date.getFullYear() === currentYear;
      }

      return true; // 'all'
    });

    this.filteredWinners = list.slice(0, 5);
  }

  onWinnersFilterChange() {
    this.updateWinnersView();
  }

  /* ================= PROJECT DELETE ================= */

  deleteProject(project: any) {
    const confirmDelete = confirm('Are you sure you want to delete this project? This action cannot be undone.');
    if (!confirmDelete) {
      return;
    }

    if (project.userId) {
      localStorage.removeItem(project.userId);
    }

    this.projects = this.projects.filter(p => p.userId !== project.userId);

    // Refresh views
    this.filterEvaluationProjects();
    this.filterProjects();
  }

}

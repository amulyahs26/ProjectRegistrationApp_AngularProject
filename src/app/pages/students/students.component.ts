import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-students',
  imports: [CommonModule, FormsModule],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  teamId = '';
  results: any[] = [];
  infoMessage = '';

  searchResults() {
    this.results = [];
    this.infoMessage = '';

    const trimmedId = this.teamId.trim();
    if (!trimmedId) {
      this.infoMessage = 'Please enter your Team ID from registration.';
      return;
    }

    const found: any[] = [];

    for (const key in localStorage) {
      if (key.startsWith('PRJ-')) {
        const raw = localStorage.getItem(key);
        if (!raw) {
          continue;
        }
        try {
          const project = JSON.parse(raw);
          if (project.registrationId === trimmedId && project.status === 'Winner') {
            found.push(project);
          }
        } catch {
          // ignore malformed entries
        }
      }
    }

    if (!found.length) {
      this.infoMessage =
        'No winner result found for this Team ID yet. Results and remarks are visible only after your team is announced as Winner.';
      return;
    }

    this.results = found.sort(
      (a, b) => (b.marks || 0) - (a.marks || 0)
    );
  }
}

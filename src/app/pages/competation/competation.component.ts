import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-competation',
  imports: [CommonModule, RouterModule],
  templateUrl: './competation.component.html',
  styleUrl: './competation.component.css'
})
export class CompetationComponent implements OnInit {
   competitions: any[] = [];
  today = new Date();

  ngOnInit() {
    const data = localStorage.getItem('competitions');
    this.competitions = data ? JSON.parse(data) : [];
  }

  getStatus(c: any): string {
    const today = new Date();
    if (today < new Date(c.startDate)) return 'Upcoming';
    if (today > new Date(c.endDate)) return 'Closed';
    return 'Open';
  }
}

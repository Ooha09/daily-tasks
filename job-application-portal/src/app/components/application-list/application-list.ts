
import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';

import { ApplicationService } from '../../services/application.service';
import { StoredApplication } from '../../models/application.model';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './application-list.html',
  styleUrl: './application-list.css'
})
export class ApplicationList implements OnInit {

  applications: StoredApplication[] = [];

  searchControl = new FormControl('');

  roleControl = new FormControl('');

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  constructor(
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.applications =
      this.applicationService.getAllApplications();
  }

  get filteredApplications(): StoredApplication[] {

    const search = (this.searchControl.value || '').toLowerCase();

    const role = this.roleControl.value || '';

    return this.applications.filter(application => {

      const name =
        application.personalInformation.fullName.toLowerCase();

      const matchesName = name.includes(search);

      const matchesRole =
        !role ||
        application.professionalInformation.jobRole === role;

      return matchesName && matchesRole;

    });

  }

  deleteApplication(id: number): void {

    if (confirm('Are you sure you want to delete this application?')) {

      this.applicationService.deleteApplication(id);

      this.loadApplications();

    }

  }

}

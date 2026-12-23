
import { Injectable } from '@angular/core';

import {
  StoredApplication,
  ApplicationData
} from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: StoredApplication[] = [];

  private nextId = 1;

  addApplication(application: ApplicationData): void {

    const {
      accountInformation,
      ...applicationData
    } = application;

    const newApplication: StoredApplication = {
      id: this.nextId++,
      ...applicationData,
      skills: application.skills.map(skill => ({ ...skill })),
      projects: application.projects.map(project => ({ ...project }))
    };

    this.applications.push(newApplication);
  }

  getAllApplications(): StoredApplication[] {
    return this.applications;
  }

  getApplicationById(id: number): StoredApplication | undefined {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: number): void {
    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }
}


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ApplicationService } from '../../services/application.service';
import { StoredApplication } from '../../models/application.model';
import { ExperienceLabelPipe } from '../../pipes/experience-label-pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ExperienceLabelPipe
  ],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetails implements OnInit {

  application?: StoredApplication;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.application =
      this.applicationService.getApplicationById(id);

  }

}

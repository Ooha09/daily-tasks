
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  constructor(public authService: AuthService) {}

  employee = {
    name: 'Praneeth',
    email: 'employee@gmail.com',
    department: 'ECE',
    designation: 'Frontend Developer',
    employeeId: 'EMP101'
  };

  tasks = [
    {
      id: 1,
      title: 'Complete Angular Components',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Implement Authentication',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Implement Route Guards',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Apply Bootstrap Styling',
      status: 'Pending'
    }
  ];

}

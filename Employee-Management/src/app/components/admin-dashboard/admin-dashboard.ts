
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  adminName: string = 'Admin';

  employees = [
    {
      id: 1,
      name: 'Praneeth',
      email: 'praneeth@gmail.com',
      department: 'ECE',
      role: 'Frontend Developer'
    },
    {
      id: 2,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      department: 'CSE',
      role: 'Backend Developer'
    },
    {
      id: 3,
      name: 'Priya',
      email: 'priya@gmail.com',
      department: 'IT',
      role: 'UI Designer'
    },
    {
      id: 4,
      name: 'Sneha',
      email: 'sneha@gmail.com',
      department: 'ECE',
      role: 'Software Tester'
    },
    {
      id: 5,
      name: 'Kiran',
      email: 'kiran@gmail.com',
      department: 'CSE',
      role: 'Java Developer'
    }
  ];

  get totalEmployees(): number {
    return this.employees.length;
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(
      employee => employee.id !== id
    );
  }

}

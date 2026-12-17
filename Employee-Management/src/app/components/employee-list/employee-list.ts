
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees = [
    { id: 1, name: 'Praneeth', department: 'ECE', email: 'praneeth@gmail.com' },
    { id: 2, name: 'Rahul', department: 'CSE', email: 'rahul@gmail.com' },
    { id: 3, name: 'Priya', department: 'IT', email: 'priya@gmail.com' },
    { id: 4, name: 'Sneha', department: 'ECE', email: 'sneha@gmail.com' },
    { id: 5, name: 'Kiran', department: 'CSE', email: 'kiran@gmail.com' }
  ];

}

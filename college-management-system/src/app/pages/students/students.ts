import { Component } from '@angular/core';

import { students } from  '../../model/students-model';
import { StudentType } from '../../types/studenttype';
@Component({
  imports: [],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  allstudents:StudentType[]=students
}

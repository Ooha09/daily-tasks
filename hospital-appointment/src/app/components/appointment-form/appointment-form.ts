
import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked =
    new EventEmitter<Appointment>();

  @ViewChild('patientNameInput')
  patientNameInput!: ElementRef<HTMLInputElement>;

  @ViewChild('appointmentNgForm')
  appointmentNgForm!: NgForm;

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {

    'General Medicine': [
      'Dr. Rahul Sharma',
      'Dr. Priya Reddy'
    ],

    'Cardiology': [
      'Dr. Arjun Kumar',
      'Dr. Meena Rao'
    ],

    'Dermatology': [
      'Dr. Sneha Patel',
      'Dr. Kiran Reddy'
    ],

    'Orthopedics': [
      'Dr. Vikram Singh',
      'Dr. Anil Kumar'
    ],

    'Neurology': [
      'Dr. Ravi Teja',
      'Dr. Anusha Rao'
    ]

  };

  doctorList: string[] = [];

  today = this.getTodayDate();

  appointment: any = {
    patientName: '',
    email: '',
    phone: '',
    age: null,
    gender: '',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    terms: false
  };

  getTodayDate(): string {

    const date = new Date();

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }

  onDepartmentChange() {

    this.doctorList =
      this.doctors[this.appointment.department] || [];

    this.appointment.doctorName = '';

  }

  submitAppointment(form: NgForm) {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const newAppointment: Appointment = {

      id: Date.now(),

      patientName: this.appointment.patientName,

      email: this.appointment.email,

      phone: this.appointment.phone,

      age: Number(this.appointment.age),

      gender: this.appointment.gender,

      department: this.appointment.department,

      doctorName: this.appointment.doctorName,

      appointmentDate: this.appointment.appointmentDate,

      appointmentTime: this.appointment.appointmentTime,

      reason: this.appointment.reason,

      status: 'Confirmed'

    };

    this.appointmentBooked.emit(newAppointment);

    this.resetAppointmentForm();

  }

  resetAppointmentForm() {

    this.appointment = {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      terms: false
    };

    this.doctorList = [];

    if (this.appointmentNgForm) {
      this.appointmentNgForm.resetForm(this.appointment);
    }

  }

  focusPatientName() {

    this.patientNameInput.nativeElement.focus();

  }

}

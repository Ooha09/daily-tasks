
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  hospitalName = 'City Care Hospital';

  email = 'citycarehospital@gmail.com';

  phone = '+91 9876543210';

  address = 'Vijayawada, Andhra Pradesh';

  year = new Date().getFullYear();

}

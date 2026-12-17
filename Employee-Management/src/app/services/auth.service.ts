
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  email: string;
  password: string;
  role: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN',
      name: 'Admin'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      name: 'Praneeth'
    }
  ];

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      const loggedInUser = {
        email: user.email,
        role: user.role,
        name: user.name
      };

      localStorage.setItem(
        'currentUser',
        JSON.stringify(loggedInUser)
      );

      return true;
    }

    return false;
  }

  getUser() {
    const user = localStorage.getItem('currentUser');

    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  getRole(): string | null {
    const user = this.getUser();

    return user ? user.role : null;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Suspended' | 'In review';
  joined: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  search = '';

  readonly users: User[] = [
    { name: 'Sara Abdullah', email: 'sara.a@example.com', role: 'Product Manager', status: 'Active', joined: 'Mar 12, 2024' },
    { name: 'Mohamed Fathy', email: 'mohamed.f@example.com', role: 'Frontend Developer', status: 'Active', joined: 'Jan 02, 2024' },
    { name: 'Nour El-Huda', email: 'nour.h@example.com', role: 'Data Analyst', status: 'In review', joined: 'Apr 28, 2024' },
    { name: 'Youssef Kabil', email: 'youssef.k@example.com', role: 'Support Engineer', status: 'Suspended', joined: 'Nov 15, 2023' },
    { name: 'Mariam Salah', email: 'mariam.s@example.com', role: 'Marketing', status: 'Active', joined: 'May 30, 2024' },
    { name: 'Ahmed Gamal', email: 'ahmed.g@example.com', role: 'Backend Developer', status: 'Active', joined: 'Feb 09, 2024' },
    { name: 'Heba Samir', email: 'heba.s@example.com', role: 'HR Specialist', status: 'In review', joined: 'Jun 21, 2024' },
  ];

  get filtered(): User[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.users;
    return this.users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q)
    );
  }

  initials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map((p) => p[0])
      .join('');
  }
}

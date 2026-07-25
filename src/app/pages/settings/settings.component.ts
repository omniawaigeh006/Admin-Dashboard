import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ToggleRow {
  label: string;
  desc: string;
  enabled: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  fullName = 'Omnia Waigeh';
  email = 'omniawaigeh@gmail.com';
  timezone = 'GMT+2 Cairo';

  toggles: ToggleRow[] = [
    { label: 'Email notifications', desc: 'Receive a daily activity summary by email', enabled: true },
    { label: 'Push alerts', desc: 'Instant alert when usage limits are exceeded', enabled: true },
    { label: 'Read-only mode', desc: 'Temporarily block any changes from this account', enabled: false },
    { label: 'Two-factor authentication', desc: 'An extra layer of security at sign-in', enabled: false },
  ];

  saved = false;

  save(): void {
    this.saved = true;
    setTimeout(() => (this.saved = false), 2200);
  }
}

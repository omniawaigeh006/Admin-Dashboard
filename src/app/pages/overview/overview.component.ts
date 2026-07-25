import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Kpi {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  series: number[];
  icon: string;
}

interface ActivityRow {
  time: string;
  text: string;
  tag: 'success' | 'warning' | 'info';
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
})
export class OverviewComponent {
  readonly kpis: Kpi[] = [
    { label: 'Daily revenue', value: '$4,823', delta: '+12.4%', positive: true, series: [4, 6, 5, 8, 7, 9, 12, 10, 13, 15], icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
    { label: "Today's visitors", value: '9,842', delta: '+4.1%', positive: true, series: [6, 5, 7, 6, 8, 9, 8, 10, 9, 11], icon: 'M16 14a4 4 0 10-8 0M12 12a4 4 0 100-8 4 4 0 000 8zM3 20a9 9 0 0118 0' },
    { label: 'Bounce rate', value: '31.2%', delta: '-2.3%', positive: true, series: [12, 11, 13, 10, 9, 10, 8, 9, 7, 6], icon: 'M3 12h4l3 8 4-16 3 8h4' },
    { label: 'Open support tickets', value: '17', delta: '+3', positive: false, series: [5, 6, 6, 7, 9, 8, 10, 12, 14, 17], icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z' },
  ];

  readonly weeklyBars = [
    { day: 'Sat', value: 62 },
    { day: 'Sun', value: 74 },
    { day: 'Mon', value: 58 },
    { day: 'Tue', value: 89 },
    { day: 'Wed', value: 95 },
    { day: 'Thu', value: 71 },
    { day: 'Fri', value: 40 },
  ];

  readonly activity: ActivityRow[] = [
    { time: '10:42', text: 'Batch #A-3391 processed successfully', tag: 'success' },
    { time: '10:15', text: 'Database usage reached 82%', tag: 'warning' },
    { time: '09:58', text: 'New user joined: Sara Abdullah', tag: 'info' },
    { time: '09:30', text: 'Deployed new frontend release v2.4.1', tag: 'info' },
    { time: '08:57', text: 'Repeated failed login attempts from an unknown IP', tag: 'warning' },
  ];

  sparklinePath(series: number[]): string {
    const w = 100;
    const h = 32;
    const max = Math.max(...series);
    const min = Math.min(...series);
    const range = max - min || 1;
    const step = w / (series.length - 1);
    return series
      .map((v, i) => {
        const x = i * step;
        const y = h - ((v - min) / range) * h;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }

  sparklineArea(series: number[]): string {
    const line = this.sparklinePath(series);
    const w = 100;
    const h = 32;
    return `${line} L${w},${h} L0,${h} Z`;
  }

  readonly maxBar = Math.max(...this.weeklyBars.map((b) => b.value));
}

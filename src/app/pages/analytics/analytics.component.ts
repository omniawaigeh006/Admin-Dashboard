import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Channel {
  name: string;
  visits: number;
  conversion: string;
  share: number;
  color: string;
}

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
})
export class AnalyticsComponent {
  readonly months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  readonly seriesA = [30, 42, 38, 55, 61, 58, 72];
  readonly seriesB = [20, 24, 30, 28, 35, 40, 46];

  readonly channels: Channel[] = [
    { name: 'Direct search', visits: 12480, conversion: '4.8%', share: 38, color: 'var(--signal-cyan)' },
    { name: 'Social media', visits: 8620, conversion: '2.9%', share: 26, color: 'var(--signal-amber)' },
    { name: 'Referral', visits: 5210, conversion: '3.4%', share: 16, color: '#8b93f0' },
    { name: 'Email', visits: 4180, conversion: '6.1%', share: 13, color: '#5b6790' },
    { name: 'Other', visits: 2260, conversion: '1.7%', share: 7, color: 'var(--signal-red)' },
  ];

  linePath(series: number[], w = 600, h = 220): string {
    const max = Math.max(...this.seriesA, ...this.seriesB);
    const step = w / (series.length - 1);
    return series
      .map((v, i) => {
        const x = i * step;
        const y = h - (v / max) * (h - 20);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }

  areaPath(series: number[], w = 600, h = 220): string {
    const line = this.linePath(series, w, h);
    return `${line} L${w},${h} L0,${h} Z`;
  }
}

import { Component, OnDestroy, OnInit, signal } from '@angular/core';

interface Decoration {
  id: number;
  symbol: string;
  left: number;
  size: number;
  color: string;
  duration: number;
  drift: number;
}

@Component({
  selector: 'app-floating-decorations',
  standalone: true,
  imports: [],
  templateUrl: './floating-decorations.html',
  styleUrl: './floating-decorations.css'
})
export class FloatingDecorations implements OnInit, OnDestroy {

  decorations = signal<Decoration[]>([]);

  private nextId = 0;
  private intervalId?: ReturnType<typeof setInterval>;
  private timeoutIds: ReturnType<typeof setTimeout>[] = [];

  private readonly symbols = ['✿', '✦', '❀', '✧', '✺'];

  private readonly colors = [
    '#d97735',
    '#e8ad35',
    '#a94e38',
    '#fff0c2'
  ];

  ngOnInit(): void {
    for (let i = 0; i < 25; i++) {
      const timeoutId = setTimeout(() => {
        this.createDecoration();
      }, i * 100);

      this.timeoutIds.push(timeoutId);
    }

    this.intervalId = setInterval(() => {
      this.createDecoration();
    }, 350);
  }

  private createDecoration(): void {
    const decoration: Decoration = {
      id: this.nextId++,
      symbol: this.randomItem(this.symbols),
      left: Math.random() * 100,
      size: 12 + Math.random() * 15,
      color: this.randomItem(this.colors),
      duration: 4 + Math.random() * 4,
      drift: -90 + Math.random() * 180
    };

    this.decorations.update(items => [...items, decoration]);

    const timeoutId = setTimeout(() => {
      this.decorations.update(items =>
        items.filter(item => item.id !== decoration.id)
      );
    }, decoration.duration * 1000);

    this.timeoutIds.push(timeoutId);
  }

  private randomItem<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
  }

  ngOnDestroy(): void {
    if (this.intervalId !== undefined) {
      clearInterval(this.intervalId);
    }

    this.timeoutIds.forEach(timeoutId => clearTimeout(timeoutId));
  }
}

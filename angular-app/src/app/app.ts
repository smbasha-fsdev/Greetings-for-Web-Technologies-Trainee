import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloatingDecorations } from './components/floating-decorations/floating-decorations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FloatingDecorations],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

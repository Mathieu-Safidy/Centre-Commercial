import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {TestComponent} from './components/test/test.component';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TestComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {}

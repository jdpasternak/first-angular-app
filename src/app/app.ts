import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomButton } from './custom-button/custom-button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CustomButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-angular-app');
  protected count = signal(0);

  handleIncrease = () => {
    this.count.update((c) => c + 1);
  }

  handleDecrease = () => {
    this.count.update((c) => c - 1);
  }
}

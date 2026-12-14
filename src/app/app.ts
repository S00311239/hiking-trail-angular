import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from './core/auth/auth-custom';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
            RouterLink, 
            MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('hiking-trail-angular');

  protected readonly auth = inject(AuthCustomService);
  protected readonly router = inject(Router);
}

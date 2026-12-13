
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from '../../../../core/auth/auth-custom';
import { RegisterUserDto } from '../../../../core/interceptors/models/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthCustomService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {

    if (this.registerForm.invalid) return;

    const details: RegisterUserDto = this.registerForm.getRawValue();

    this.auth.addUser(details).subscribe({
      next: () => {
        this.snackBar.open('Account created. Please log in.', 'Close', {
          duration: 3000
        });
        void this.router.navigate(['/login']);
      },
      error: (error) => this.openErrorSnackBar(error.message)
    });
  }

  private openErrorSnackBar(message: string): void {
    this.snackBar.open(message, 'Dismiss', {
      duration: 15000,
      panelClass: ['error-snackbar']
    });
  }
}

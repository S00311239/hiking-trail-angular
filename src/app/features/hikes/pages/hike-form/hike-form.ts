
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HikeService } from '../../services/hike';
import { CreateHikeDto } from '../../models/hike.model';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hike-form',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatSelectModule,
    MatProgressBarModule
  ],
  templateUrl: './hike-form.html',
  styleUrl: './hike-form.scss',
})

export class HikeForm {

  private formBuilder = inject(FormBuilder);
  private hikeService = inject(HikeService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);

  saving = signal(false);

  hikeForm = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    description: ['', Validators.required],
    distanceInKm: [0, [Validators.required, Validators.min(0.1)]],
    difficulty: ['', Validators.required],
    duration: [0, [Validators.required, Validators.min(1)]],
  });

  onSubmit(): void {
    if (this.hikeForm.invalid) {
      this.hikeForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.hikeForm.disable();

    const hikeData: CreateHikeDto = this.hikeForm.getRawValue();

    this.hikeService.addHike(hikeData).subscribe({
      next: (response) => {
        this.snackBar.open('Hike saved successfully!', 'Close', {
          duration: 5000
        });

        console.log('Hike added successfully:', response);
        this.router.navigate(['/hikes']);
      },
      error: (error) => {
        console.error('Error adding hike:', error);

        this.saving.set(false);
        this.hikeForm.enable();

        this.snackBar.open('Error saving hike. Please try again.', 'Close', {
          duration: 5000
        });
      }
    });
  }
}

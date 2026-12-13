import { Component, inject, input, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { HikeService } from '../../services/hike';
import { CreateHikeDto, UpdateHikeDto } from '../../models/hike.model';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-hike-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatProgressBarModule
  ],
  templateUrl: './hike-form.html',
  styleUrl: './hike-form.scss'
})
export class HikeForm implements OnInit {

  // Creates the reactive form
  private formBuilder = inject(FormBuilder);

  // Sends requests to Express
  private hikeService = inject(HikeService);

  // Navigates after submission
  private router = inject(Router);
  
  // Displays success notifications
  private snackBar = inject(MatSnackBar);

  // Optional ID meaning: undefined means create, a value means edit
  readonly id = input<string>();

  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);



  readonly hikeForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    location: ['', Validators.required],
    description: ['', Validators.required],
    distanceInKm: [1, [Validators.required, Validators.min(0.1)]],
    difficulty: ['easy' as 'easy' | 'medium' | 'hard', Validators.required],
    duration: [60, [Validators.required, Validators.min(1)]]
  });



  ngOnInit(): void {
    const id = this.id();

    // checking whether its creating or editiing
    if (!id) return;

    this.hikeService.getHikeById(id).subscribe({
      next: (hike) => {
        this.hikeForm.patchValue({
          name: hike.name,
          location: hike.location,
          description: hike.description,
          distanceInKm: hike.distanceInKm,
          difficulty: hike.difficulty,
          duration: hike.duration
        });
      },
      error: (err: Error) => this.saveError.set(err.message)
    });
  }



  onSubmit(): void {

    // checking form validation
    if (this.hikeForm.invalid) {
      this.hikeForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.saveError.set(null);
    this.hikeForm.disable();

    // retrieve values from all the form control
    const formValue = this.hikeForm.getRawValue();

    const newHike: CreateHikeDto = {
      ...formValue
    };

    const id = this.id();

    const changes: UpdateHikeDto = {
      ...formValue
    };

    // handles create or edit hike
    const request = id
      ? this.hikeService.updateHike(id, changes)
      : this.hikeService.addHike(newHike);

    request.subscribe({
      next: () => {
        this.snackBar.open(
          id ? 'Hike updated successfully!' : 'Hike created successfully!',
          'Close',
          { duration: 3000 }
        );

        this.router.navigate(['/hikes']);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
        this.hikeForm.enable();
      }
    });
  }
}
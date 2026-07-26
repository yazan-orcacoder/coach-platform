import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MuscleName } from '@models/enums/muscle-name.enum';
import { MainService } from '@services/main.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-exercise',
  templateUrl: './add-exercise.component.html',
  styleUrls: ['./add-exercise.component.scss'],
})
export class AddExerciseComponent implements OnInit {
  processing = false;

  exercise = {
    name: '',
    description: '',
    video: '',
    muscle: MuscleName.LEGS,
  };

  muscleOptions = [
    { label: 'Legs', value: MuscleName.LEGS },
    { label: 'Back', value: MuscleName.BACK },
    { label: 'Chest', value: MuscleName.CHEST },
    { label: 'Shoulder', value: MuscleName.SHOULDER },
    { label: 'Triceps', value: MuscleName.TRICEPS },
    { label: 'Biceps', value: MuscleName.BICEPS },
    { label: 'Abs', value: MuscleName.ABS },
    { label: 'Core', value: MuscleName.CORE },
  ];

  constructor(private mainService: MainService, private location: Location) {}

  ngOnInit(): void {}

  onSubmit() {
    this.processing = true;
    this.mainService.ApiService.ExerciseService.create(this.exercise).subscribe(
      (response) => {
        this.processing = false;
        this.mainService.UIService.successToast(
          'Exercice Has Been Created Successfuly'
        );

        this.back();
      },
      (error) => {
        this.processing = false;
        this.mainService.UIService.dangerToast(error.error.message);
                // this.back();
      }
    );
  }

  back() {
    this.location.back();
  }
}

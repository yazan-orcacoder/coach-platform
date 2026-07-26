import { trigger, transition, style, animate } from '@angular/animations';
import { Component, OnInit, Input } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { ActivatedRoute, Params } from '@angular/router';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';
@Component({
  selector: 'app-program',
  templateUrl: './program.component.html',
  styleUrls: ['./program.component.scss'],
  animations: [
    trigger('fadeInOut', [
      // Fade In
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s ease-in', style({ opacity: 1 })),
      ]),
      // Fade Out
      transition(':leave', [
        style({ opacity: 1 }),
        animate('1s ease-out', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class ProgramComponent implements OnInit {
  trainingID: any;
  programID: any = null;
  program: FormGroup;

  constructor(
    private fb: FormBuilder,
    private mainService: MainService,
    private route: ActivatedRoute
  ) {
    this.program = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      days: this.fb.array([]),
    });
  }

  ngOnInit() {
    this.route.params.subscribe((params: Params) => {
      this.trainingID = params['id'];
      this.days.clear();
      this.populateForm(this.trainingID);
    });
  }

  get days(): FormArray {
    return this.program.get('days') as FormArray;
  }
  getDayExercises(day: AbstractControl): AbstractControl[] {
    return (day.get('exercises') as FormArray).controls;
  }

  sortDay(day: AbstractControl) {
    let exercises = this.getDayExercises(day);
    exercises.sort((a, b) => a.get('order')?.value - b.get('order')?.value);
  }
  async populateForm(trainingID: any) {
    this.processing = true;
    let data = await firstValueFrom(
      this.mainService.ApiService.ProgramService.getTrainingPrograms(trainingID)
    );

    if (data.length == 0) {
      this.processing = false;

      return;
    }
    data = data[0];

    this.programID = data.programID;
    this.program.patchValue({
      name: data.name,
      description: data.description,
      startDate: data.startDate.substring(0, 10),
      endDate: data.endDate.substring(0, 10),
    });

    const dayFA = this.days;
    data.days.forEach((day: any) => {
      const exercisesFGs = day.exercises.map((exercise: any) =>
        this.fb.group(exercise)
      );
      const exercisesFA = this.fb.array(exercisesFGs);
      const dayFG = this.fb.group({
        day: day.day,
        exercises: exercisesFA,
      });
      this.sortDay(dayFG);
      dayFA.push(dayFG);
    });

    this.processing = false;
  }

  addDay(): void {
    this.days.push(
      this.fb.group({
        day: [this.days.length + '', Validators.required],
        exercises: this.fb.array([]),
      })
    );
  }

  addExercise(dayIndex: number): void {
    const dayFormGroup = this.days.at(dayIndex) as FormGroup;
    const exercisesFormArray = dayFormGroup.get('exercises') as FormArray;

    const exerciseGroup = this.fb.group({
      sets: [0, Validators.required],
      reps: [0, Validators.required],
      name: ['', Validators.required],
      order: [exercisesFormArray.length, Validators.required],
    });

    exercisesFormArray.push(exerciseGroup);
  }

  removeExercise(dayIndex: number, exerciseIndex: number): void {
    const dayFormGroup = this.days.at(dayIndex) as FormGroup;
    const exercisesFormArray = dayFormGroup.get('exercises') as FormArray;
    exercisesFormArray.removeAt(exerciseIndex);
  }
  showDescription(description: string) {
    this.mainService.UIService.normalToast(description);
  }
  showVideo(url: string) {
    this.mainService.UIService.presentImage(url);
  }

  processing = false;
}

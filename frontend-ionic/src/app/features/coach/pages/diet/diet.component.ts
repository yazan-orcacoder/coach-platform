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
  selector: 'app-diet',
  templateUrl: './diet.component.html',
  styleUrls: ['./diet.component.scss'],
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
export class DietComponent implements OnInit {
  trainingID: any;
  dietID: any = null;
  diet: FormGroup;

  constructor(
    private fb: FormBuilder,
    private mainService: MainService,
    private route: ActivatedRoute
  ) {
    this.diet = this.fb.group({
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
      this.populateForm(this.trainingID);
    });
  }

  get days(): FormArray {
    return this.diet.get('days') as FormArray;
  }
  getDayMeals(day: AbstractControl): AbstractControl[] {
    return (day.get('meals') as FormArray).controls;
  }

  sortDay(day: AbstractControl) {
    let meals = this.getDayMeals(day);
    meals.sort((a, b) => a.get('order')?.value - b.get('order')?.value);
  }
  async populateForm(trainingID: any) {
    this.processing = true;
    let data = await firstValueFrom(
      this.mainService.ApiService.DietService.getTrainingDiets(trainingID)
    );

    if (data.length == 0) {
      this.processing = false;

      return;
    }
    data = data[0];

    this.dietID = data.dietID;
    this.diet.patchValue({
      name: data.name,
      description: data.description,
      startDate: data.startDate.substring(0, 10),
      endDate: data.endDate.substring(0, 10),
    });

    const dayFA = this.days;
    data.days.forEach((day: any) => {
      const mealsFGs = day.meals.map((meal: any) => this.fb.group(meal));
      const mealsFA = this.fb.array(mealsFGs);
      const dayFG = this.fb.group({
        day: day.day,
        meals: mealsFA,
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
        meals: this.fb.array([]),
      })
    );
  }

  addMeal(dayIndex: number): void {
    const dayFormGroup = this.days.at(dayIndex) as FormGroup;
    const mealsFormArray = dayFormGroup.get('meals') as FormArray;

    const mealGroup = this.fb.group({
      meal: ['', Validators.required],
      quantity: ['', Validators.required],
      time: ['', Validators.required],
      order: [mealsFormArray.length, Validators.required],
    });

    mealsFormArray.push(mealGroup);
  }

  removeDay(dayIndex: number): void {
    this.days.removeAt(dayIndex);
  }

  removeMeal(dayIndex: number, mealIndex: number): void {
    const dayFormGroup = this.days.at(dayIndex) as FormGroup;
    const mealsFormArray = dayFormGroup.get('meals') as FormArray;
    mealsFormArray.removeAt(mealIndex);
  }

  processing = false;
  async onSubmit() {
    if (this.processing) return;

    let req = this.diet.value;
    req.startDate = new Date(req.startDate).toISOString();
    req.endDate = new Date(req.endDate).toISOString();
    
    if (!this.dietID) {
      try {
        req.trainingID = parseInt(this.trainingID);
        let p = await firstValueFrom(
          this.mainService.ApiService.DietService.create(req)
        );
        this.mainService.UIService.successToast('diet added successfully');
        this.dietID = p.dietID;
      } catch (e) {
        this.mainService.UIService.dangerToast();
      } finally {
        this.processing = false;
      }
    } else {
      try {
        await firstValueFrom(
          this.mainService.ApiService.DietService.update(this.dietID, req)
        );
        this.mainService.UIService.successToast('diet updated successfully');
      } catch (e) {
        this.mainService.UIService.dangerToast();
      } finally {
        this.processing = false;
      }
    }
  }
}

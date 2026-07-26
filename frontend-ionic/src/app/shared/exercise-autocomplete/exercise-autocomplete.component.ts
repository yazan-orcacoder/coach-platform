import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Exercise } from '@models/exercise.model';
import { ExerciseService } from '@services/api/exercise.service';
import { debounceTime, distinctUntilChanged, startWith } from 'rxjs';

@Component({
  selector: 'app-exercise-autocomplete',
  templateUrl: './exercise-autocomplete.component.html',
  styleUrls: ['./exercise-autocomplete.component.scss'],
})
export class ExerciseAutocompleteComponent implements OnInit {
  @Input() searchTerm: string = '';
  exercises: Exercise[] = [];

  @Output() selectedExercise = new EventEmitter<Exercise>();

  constructor(private exerciseService: ExerciseService) {}

  ngOnInit(): void {
  }

  searchExercise() {
    if (this.searchTerm.trim()) {
      this.exerciseService
        .fetchAll(1, 5, undefined, this.searchTerm)
        .pipe(
          startWith({ count: 0, data: [] }),
          debounceTime(500),
          distinctUntilChanged()
        )
        .subscribe((response: any) => {
          this.exercises = response.data;
        });
    } else {
      this.exercises = [];
    }
  }

  selectExercise(exercise: Exercise) {
    this.selectedExercise.emit(exercise);
    this.exercises = [];
    this.searchTerm = exercise.name;
  }
}

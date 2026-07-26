import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Exercise } from '@models/exercise.model';
import { API_URL } from '@services/api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExerciseService {
  constructor(private http: HttpClient) {}

  fetchAll(
    page: number,
    limit: number,
    filter?: Record<string, any>,
    search?: string
  ): Observable<{ count: number; data: Exercise[] }> {
    const params: any = { page, limit };
    if (filter) {
      params.filter = JSON.stringify(filter);
    }
    if (search) {
      params.search = search;
    }

    return this.http.get<{ count: number; data: Exercise[] }>(`${API_URL}exercise/fetchAll`, {
      params,
    });
  }

  create(exerciseDto: any): Observable<Exercise> {
    return this.http.post<Exercise>(`${API_URL}exercise/create`, exerciseDto);
  }
}

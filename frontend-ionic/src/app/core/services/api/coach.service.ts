import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Coach } from '@models/coach.model';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CoachService {
  constructor(private http: HttpClient) {}

  fetchOne(id: number): Observable<Coach> {
    return this.http.get<Coach>(`${API_URL}coach/fetchOne?id=${id}`);
  }

  createCoach(data: any): Observable<any> {
    return this.http.post<any>(API_URL + 'coach/create', data);
  }

  createProgram(program: any): Observable<any> {
    return this.http.post<any>(API_URL + 'program/', program);
  }

  update(id: number, data: any): Observable<Coach> {
    return this.http.put<Coach>(`${API_URL}coach/update/${id}`, data);
  }
}

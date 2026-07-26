import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProgramService {
  constructor(private http: HttpClient) {}

  getTrainingPrograms(trainingID: any): Observable<any> {
    return this.http
      .get<any>(
        API_URL +
          'program/fetchAll?page=1&limit=1000&filter[training][trainingID]=' +
          trainingID
      )
      .pipe(map((e) => e.data));
  }

  create(program: any): Observable<any> {
    return this.http.post<any>(API_URL + 'program/create/', program);
  }

  update(programID: string, program: any): Observable<any> {
    return this.http.put<any>(API_URL + 'program/update/' + programID, program);
  }
}

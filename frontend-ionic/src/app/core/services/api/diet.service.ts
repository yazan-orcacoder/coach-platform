import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DietService {
  constructor(private http: HttpClient) {}

  getTrainingDiets(trainingID: any): Observable<any> {
    return this.http
      .get<any>(
        API_URL +
          'diet/fetchAll?page=1&limit=1000&filter[training][trainingID]=' +
          trainingID
      )
      .pipe(map((e) => e.data));
  }

  create(diet: any): Observable<any> {
    return this.http.post<any>(API_URL + 'diet/create/', diet);
  }

  update(dietID: string, diet: any): Observable<any> {
    return this.http.put<any>(API_URL + 'diet/update/' + dietID, diet);
  }
}

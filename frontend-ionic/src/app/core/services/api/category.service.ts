import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  fetchCategoryOptions(): Observable<any[]> {
    return this.http
      .get<any>(API_URL + 'category/fetchAll?page=1&limit=1000')
      .pipe(map((e) => e.data));
  }

  fetchCoaches(categoryId: string): Observable<any[]> {
    return this.http
      .get<any>(API_URL + 'category/fetchOne?id=' + categoryId)
      .pipe(map((e) => e.coaches));
  }

}

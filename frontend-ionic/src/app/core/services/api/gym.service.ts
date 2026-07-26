import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Enrollment } from '@models/enrollment.model';
import { Gym } from '@models/gym.model';
import { Membership } from '@models/membership.model';
import { API_URL } from '@services/api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GymService {
  constructor(private http: HttpClient) {}

  fetchAll(
    page: number,
    limit: number,
    filter?: Record<string, any>,
    search?: string
  ): Observable<{ count: number; data: Gym[] }> {
    const params: any = { page, limit };
    if (filter) {
      params.filter = JSON.stringify(filter);
    }
    if (search) {
      params.search = search;
    }

    return this.http.get<{ count: number; data: Gym[] }>(`${API_URL}gym/fetchAll`, {
      params,
    });
  }

  fetchCount(): Observable<number> {
    return this.http.get<number>(`${API_URL}gym/count`);
  }

  fetchOne(id: number): Observable<Gym> {
    return this.http.get<Gym>(`${API_URL}gym/fetchOne?id=${id}`);
  }

  create(gymDto: any): Observable<Gym> {
    return this.http.post<Gym>(`${API_URL}gym/create`, gymDto);
  }

  update(id: number, gymDto: any): Observable<Gym> {
    return this.http.put<Gym>(`${API_URL}gym/update/${id}`, gymDto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}gym/delete/${id}`);
  }

  fetchMemberships(
    page: number,
    limit: number,
    filter?: Record<string, any>,
    search?: string
  ): Observable<{ count: number; data: Membership[] }> {
    const params: any = { page, limit };
    if (filter) {
      params.filter = JSON.stringify(filter);
    }
    if (search) {
      params.search = search;
    }

    return this.http.get<{ count: number; data: Membership[] }>(`${API_URL}membership/fetchMyMemberships`, {
      params,
    });
  }

  fetchEnrollments(
    page: number,
    limit: number,
    filter?: Record<string, any>,
    search?: string
  ): Observable<{ count: number; data: Enrollment[] }> {
    const params: any = { page, limit };
    if (filter) {
      params.filter = JSON.stringify(filter);
    }
    if (search) {
      params.search = search;
    }

    return this.http.get<{ count: number; data: Enrollment[] }>(`${API_URL}enrollment/fetchMyEnrollments`, {
      params,
    });
  }
}

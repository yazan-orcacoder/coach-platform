import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TrainingService {
  constructor(private http: HttpClient) {}

  fetchPlayerTraining(player: any): Observable<any[]> {
    return this.http
      .get<any>(
        API_URL +
          'training/fetchAll?page=1&limit=1000&filter[playerID]=' +
          player.playerID
      )
      .pipe(map((e) => e.data));
  }

  fetchCoachPendingPlayers(coach: any): Observable<any[]> {
    return this.http
      .get<any>(
        API_URL +
          'training/fetchAll?page=1&limit=1000&filter[status]=pending&filter[coachID]=' +
          coach.coachID
      )
      .pipe(map((e) => e.data));
  }

  fetchCoachPendingPlayersCount(coach: any): Observable<number> {
    return this.http
      .get<any>(
        API_URL +
          'training/fetchAll?page=1&limit=1000&filter[status]=pending&filter[coachID]=' +
          coach.coachID
      )
      .pipe(map((e) => e.count));
  }

  fetchCoachPlayers(coach: any): Observable<any[]> {
    return this.http
      .get<any>(
        API_URL +
          'training/fetchAll?page=1&limit=1000&filter[status]=accept&filter[coachID]=' +
          coach.coachID
      )
      .pipe(map((e) => e.data));
  }

  fetchPlayerCoaches(player: any): Observable<any[]> {
    return this.http
      .get<any>(
        API_URL +
          'training/fetchAll?page=1&limit=1000&filter[status]=accept&filter[playerID]=' +
          player.playerID
      )
      .pipe(map((e) => e.data));
  }

  acceptCoachTraining(training: any): Observable<any> {
    return this.http.patch<any>(
      API_URL + 'training/accept/' + training.trainingID,
      {}
    );
  }
  refuseCoachTraining(training: any): Observable<any> {
    return this.http.patch<any>(
      API_URL + 'training/reject/' + training.trainingID,
      {}
    );
  }

  createTraining(player: any, coach: any) {
    return this.http.post<any>(API_URL + 'training/create', {
      playerID: player,
      coachID: coach,
      startDate: '2023-07-29T22:32:27.311Z',
    });
  }

  rateTraining(data: any) {
    return this.http.post(API_URL + 'rating/create', data);
  }

  remvoeTraining(id: number) {
    return this.http.delete<any>(API_URL + 'training/delete/' + id);
  }
}

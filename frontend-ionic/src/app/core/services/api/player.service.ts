import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Player } from '@models/player.model';
import { API_URL } from '@services/api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  constructor(private http: HttpClient) {}

  fetchOne(id: number): Observable<Player> {
    return this.http.get<Player>(`${API_URL}player/fetchOne?id=${id}`);
  }

  createPlayer(data: any): Observable<any> {
    return this.http.post<any>(API_URL + 'player/create', data);
  }

  update(id: number, data: any): Observable<Player> {
    return this.http.put<Player>(`${API_URL}player/update/${id}`, data);
  }


}

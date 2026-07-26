import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Account } from '@models/account.model';
import { API_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor(private http: HttpClient) {}

  signup(data: any): Observable<any[]> {
    return this.http.post<any>(API_URL + 'account/signup', data);
  }

  login(data: any): Observable<any> {
    return this.http
      .post<any>(API_URL + 'account/login', data)
      .pipe(map((e) => ({ token: e.token, ...e.player, ...e.coach })));
  }

  getAccount(accountID: string) {
    return this.http.get<any>(API_URL + 'account/fetchOne?id=' + accountID);
  }

  update(data: any): Observable<Account> {
    return this.http.put<Account>(`${API_URL}account/updateMyAccount`, data);
  }

  pay(data: any) {
    return this.http.post(API_URL + 'transaction/create', data);
  }

  fetchTransaction(
    page: number,
    limit: number,
    filter?: Record<string, any>,
    search?: string
  ): Observable<{ count: number; data: any[] }> {
    const params: any = { page, limit };
    if (filter) {
      params.filter = JSON.stringify(filter);
    }
    if (search) {
      params.search = search;
    }

    return this.http.get<{ count: number; data: any[] }>(`${API_URL}transaction/fetchAll`, {
      params,
    });
  }

}

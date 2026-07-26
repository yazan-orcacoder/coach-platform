import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL, MEDIA_URL } from '@services/api.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MediaService {
  constructor(private http: HttpClient) {}

  uploadImage(imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('files', imageFile);
    return this.http
      .post<any>(API_URL + 'media/upload', formData)
      .pipe(map((e) => e[0].path));
  }

  getMedia(path: string | undefined) {
    return MEDIA_URL + path;
  }
}

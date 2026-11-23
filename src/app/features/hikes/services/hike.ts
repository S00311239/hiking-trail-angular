import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike, CreateHikeDto, UpdateHikeDto } from '../models/hike.model';


@Injectable({
  providedIn: 'root',
})

export class HikeService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/hikes';

  getHikes(): Observable<Hike[]> {
    return this.http.get<Hike[]>(this.apiUrl);  
  }
  
  getHikeById(id: string): Observable<Hike> {
    return this.http.get<Hike>(`${this.apiUrl}/${id}`);  
  }

  addHike(hike: CreateHikeDto): Observable<Hike> {
    return this.http.post<Hike>(this.apiUrl, hike);
  }

  updateHike(id: string, changes: UpdateHikeDto): Observable<Hike> {
    return this.http.put<Hike>(`${this.apiUrl}/${id}`, changes);
  }
  deleteHike(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike } from '../models/hike.model';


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

}

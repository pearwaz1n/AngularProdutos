import { client } from './client';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  apiUrl = "http://localhost:3000/client";
  
  constructor(private http: HttpClient) { }

  getAllclient(): Observable<client[]>{
    return this.http.get<client[]>(this.apiUrl);
  }
  save(client: client): Observable<client>{
    return this.http.post<client>(this.apiUrl, client);
  }
}

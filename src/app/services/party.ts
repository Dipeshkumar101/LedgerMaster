import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Party {

  private apiUrl = 'http://localhost:6100/parties';

  constructor(private http: HttpClient) {}

  getParties(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}




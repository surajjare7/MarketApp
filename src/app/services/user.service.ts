import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';



@Injectable({ providedIn: 'root' })
export class UserService {
  private url = `${environment.apiBaseUrl}/users`;

  constructor(private http: HttpClient) {}

  login(payload:any): Observable<any> {
    console.log("LOGIN SERVICE");
    console.log(payload);
    return this.http.post(this.url, payload);
  }
}

import { Injectable } from '@angular/core';
import { LoginDto } from '../../Models/Login/login-dto';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../Environment/environment';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  constructor(private http: HttpClient) { }
  
  private baseurl = `${environment.apiUrl}/Authentication`; // Use the API URL from the environment configuration

  
  login(data: LoginDto): Observable<any> {
    return this.http.post(`${this.baseurl}/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  removeToken() {
    localStorage.removeItem('authToken');
  }

  getToken() {
    return localStorage.getItem('authToken');
  }
}

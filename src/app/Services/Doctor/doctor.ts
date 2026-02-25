import { Injectable } from '@angular/core';
import { environment } from '../../../../Environment/environment';
import { CreateDoctorDto } from '../../Models/Doctor/create-doctor-dto';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { UpdateDoctorDto } from '../../Models/Doctor/update-doctor-dto';
import { DoctorResponseDto } from '../../Models/Doctor/doctor-response-dto';

@Injectable({
  providedIn: 'root',
})
export class Doctor {
  
  constructor
    (
      private http: HttpClient
    ) { }

  private apiUrl = `${environment.apiUrl}/Doctor`;

  createDoctor(data : CreateDoctorDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, data);
  }

  getAllDoctors(): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetAll`);
  }

  deleteDoctor(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }

  updateDoctor(data: UpdateDoctorDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/update`, data);
  }
  
  getDoctorById(id: number): Observable<DoctorResponseDto> {
    return this.http.get<DoctorResponseDto>(`${this.apiUrl}/get/${id}`);
  }

  getDoctorCount() {
  return this.http.get<number>(`${this.apiUrl}/count`);
}

}

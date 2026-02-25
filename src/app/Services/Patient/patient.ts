import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../Environment/environment';
import { CreatePatientDto } from '../../Models/Patient/createpatient-dto';
import { Observable } from 'rxjs';
import { UpdatePatientDto } from '../../Models/Patient/updatepatient-dto';
import { PatientResponseDto } from '../../Models/Patient/patientresponse-dto';

@Injectable({
  providedIn: 'root',
})
export class Patient {
  
  constructor(private http: HttpClient) {}

  private baseurl = `${environment.apiUrl}/Patient`;

  createPatient(data : CreatePatientDto) : Observable<any> {
      return this.http.post(`${this.baseurl}/create`, data);
  }

  getAllPatients(): Observable<any> {
  return this.http.get(`${environment.apiUrl}/Patient/GetAll`);
  }

  getPatientById(id: string): Observable<PatientResponseDto> {
    return this.http.get<PatientResponseDto>(`${environment.apiUrl}/patient/get/${id}`);
  }

  
  deletePatient(id: number): Observable<any> {
    return this.http.delete(`${this.baseurl}/delete/${id}`);
  }

  updatePatient(data: UpdatePatientDto): Observable<any> {
    return this.http.put(`${this.baseurl}/update`, data);
  }

  getPatientCount() {
    return this.http.get<number>(`${this.baseurl}/count`);
  }
}

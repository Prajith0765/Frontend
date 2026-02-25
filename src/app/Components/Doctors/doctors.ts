import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { GridTable } from '../../SharedComponent/Grid/grid-table/grid-table';
import { Doctor } from '../../Services/Doctor/doctor';
import { Router } from '@angular/router';
import { GridColumnDTO } from '../../Models/grid-column-dto';
import { DoctorResponseDto } from '../../Models/Doctor/doctor-response-dto';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-doctors',
  imports: [CommonModule, GridTable],
  templateUrl: './doctors.html',
  styleUrl: './doctors.scss',
})
export class Doctors {

  doctors : DoctorResponseDto[] = [];
  constructor
    (
    private doctorService: Doctor,
    private router: Router,
    private cd: ChangeDetectorRef
  ) { }  
  
  gridColumns: GridColumnDTO[] = [
    { field: 'doctorId', title: 'ID', width: 80 },
    { field: 'name', title: 'Name' },
    { field: 'gender', title: 'Gender' },
    { field: 'specialization', title: 'Specialization' },
    { field: 'dateOfBirth', title: 'DOB' },
    { field: 'experience', title: 'Experience' },
    { field: 'phoneNumber', title: 'Phone' },
    { field: 'email', title: 'Email' },
    { field: 'city', title: 'City' },
    { field: 'postalCode', title: 'Postal Code' },
    { field: 'description', title: 'Description' },
  ];

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (res) => {
        this.doctors = res; 
        this.cd.detectChanges();
        this.doctors = res.map((doctor: any) => ({
        ...doctor,
        dateOfBirth: this.formatDate(doctor.dateOfBirth)
      }));
        console.log('Doctors loaded:', res);
      },
      error: (err) => {
        console.error('Error loading doctors', err);
      }
    });
  }

    // Create
    onCreate() {
      this.router.navigate(['/doctors/add']);
    }
  
    // Edit
    onEdit(data: DoctorResponseDto) {
      console.log('DATA:', data);
      this.router.navigate(['/doctors/edit', data.doctorId]);
  }
  
  formatDate(date: string): string {
  return new Date(date).toISOString().split('T')[0];
}
  
    // Delete
  onDelete(data: DoctorResponseDto) {
  
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete ${data.name}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
  
      if (result.isConfirmed) {
  
        this.doctorService.deleteDoctor(data.doctorId)
          .subscribe({
            next: () => {
  
              this.loadDoctors();
  
              Swal.fire({
                title: 'Deleted!',
                text: 'Doctor has been deleted.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
              });
  
            },
            error: () => {
              Swal.fire({
                title: 'Error!',
                text: 'Something went wrong.',
                icon: 'error'
              });
            }
          });
      }
    });
  }
}

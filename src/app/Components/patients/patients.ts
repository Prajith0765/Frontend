import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GridTable } from '../../SharedComponent/Grid/grid-table/grid-table';
import { Patient } from '../../Services/Patient/patient';
import { PatientResponseDto } from '../../Models/Patient/patientresponse-dto';
import { GridColumnDTO } from '../../Models/grid-column-dto';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, GridTable],
  templateUrl: './patients.html',
  styleUrl: './patients.scss',
})
export class Patients implements OnInit {

  patients: PatientResponseDto[] = [];

  gridColumns: GridColumnDTO[] = [
    { field: 'patientId', title: 'ID', width: 80 },
    { field: 'patientName', title: 'Name' },
    { field: 'patientType', title: 'Type' },
    { field: 'dateOfBirth', title: 'DOB' },
    { field: 'appointmentDate', title: 'Appointment' },
    { field: 'phoneNumber', title: 'Phone' },
    { field: 'city', title: 'City' }
  ];

  constructor(
    private patientService: Patient,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients() {
    this.patientService.getAllPatients().subscribe({
      next: (res) => {
        console.log('Patients loaded:', res);
        this.patients = res;
        this.cd.detectChanges();   
      },
      error: (err) => {
        console.error('Error loading patients', err);
      }
    });
  }

  // Create
  onCreate() {
    this.router.navigate(['/patients/add']);
  }

  // Edit
  onEdit(data: PatientResponseDto) {
    console.log('DATA:', data);
    this.router.navigate(['/patients/edit', data.patientId]);
  }

  // Delete
onDelete(data: PatientResponseDto) {

  Swal.fire({
    title: 'Are you sure?',
    text: `You are about to delete ${data.patientName}`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  }).then((result) => {

    if (result.isConfirmed) {

      this.patientService.deletePatient(data.patientId)
        .subscribe({
          next: () => {

            this.loadPatients();

            Swal.fire({
              title: 'Deleted!',
              text: 'Patient has been deleted.',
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
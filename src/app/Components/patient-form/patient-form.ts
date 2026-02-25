import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from '../../Services/Patient/patient';
import { PatientFormDto } from '../../Models/Patient/patient-form-dto';
import { CreatePatientDto } from '../../Models/Patient/createpatient-dto';
import { UpdatePatientDto } from '../../Models/Patient/updatepatient-dto';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss',
})
export class PatientForm implements OnInit {

  constructor(
    private router: Router,
    private service: Patient,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  patient: PatientFormDto = {
  PatientId: 0,
  PatientName: '',
  Gender: '',
  PatientType: '',
  DateOfBirth: '',
  AppointmentDate: '',
  PhoneNumber: '',
  City: '',
  PostalCode: '',
  Address: ''
};
  isEditMode: boolean = false;
  errorMessage: string | null = null;

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;

      this.service.getPatientById(id).subscribe({
        next: (res) => {

          this.patient = {
            PatientId: res.patientId,
            PatientName: res.patientName,
            Gender: res.gender,
            DateOfBirth : this.formatDate(res.dateOfBirth),
            PatientType: res.patientType,
            Address: res.address,
            City: res.city,
            PhoneNumber: res.phoneNumber,
            PostalCode: res.postalCode,
            AppointmentDate: this.formatDateTime(res.appointmentDate)
          };

          this.cd.detectChanges();  // Force update
  },
  error: () => {
    this.errorMessage = 'Error loading patient data.';
  }
      });

    } else {
      this.patient.AppointmentDate = this.getCurrentDateTime();
    }
  }

  onSubmit(form: NgForm): void {

  if (form.invalid) {
    this.errorMessage = 'Please fill in all required fields.';
    return;
  }

  if (this.isEditMode) {

    const updateDto: UpdatePatientDto = {
      PatientId: this.patient.PatientId,
      PatientName: this.patient.PatientName,
      Gender: this.patient.Gender,
      DateOfBirth: this.patient.DateOfBirth,
      PatientType: this.patient.PatientType,
      Address: this.patient.Address,
      City: this.patient.City,
      PhoneNumber: this.patient.PhoneNumber,
      PostalCode: this.patient.PostalCode,
      AppointmentDate: this.patient.AppointmentDate
    };

    this.service.updatePatient(updateDto).subscribe(() => {
      this.router.navigate(['/patients']);
    });

  } else {

    const createDto: CreatePatientDto = {
      PatientName: this.patient.PatientName,
      Gender: this.patient.Gender,
      DateOfBirth: this.patient.DateOfBirth,
      PatientType: this.patient.PatientType,
      Address: this.patient.Address,
      City: this.patient.City,
      PhoneNumber: this.patient.PhoneNumber,
      PostalCode: this.patient.PostalCode,
      AppointmentDate: this.patient.AppointmentDate
    };

    this.service.createPatient(createDto).subscribe(() => {
      this.router.navigate(['/patients']);
    });

  }
}

  getCurrentDateTime(): string {
    return new Date().toISOString().slice(0, 16);
  }

  formatDateTime(date: string): string {
    return new Date(date).toISOString().slice(0, 16);
  }

  formatDate(date: string): string {
    return new Date(date).toISOString().split('T')[0];
  }

  onCancel(): void {
    this.router.navigate(['/patients']);
  }
}
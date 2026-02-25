import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CreateDoctorDto } from '../../Models/Doctor/create-doctor-dto';
import { DoctorFormDto } from '../../Models/Doctor/doctor-form-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { Doctor } from '../../Services/Doctor/doctor';
import { UpdateDoctorDto } from '../../Models/Doctor/update-doctor-dto';

@Component({
  selector: 'app-doctor-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './doctor-form.html',
  styleUrl: './doctor-form.scss',
})
export class DoctorForm implements OnInit {

  constructor(
    private router: Router,
    private service: Doctor,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  doctor: DoctorFormDto = {
    doctorId: 0,
    name: '',
    gender: '',
    dateOfBirth: '',
    specialization: '',
    experience: 0,
    phoneNumber: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    description: ''
  };

  isEditMode: boolean = false;
  errorMessage: string | null = null;

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;

      this.service.getDoctorById(Number(id)).subscribe({
        next: (res) => {

          this.doctor = {
            doctorId: res.doctorId,
            name: res.name,
            gender: res.gender,
            dateOfBirth: this.formatDate(res.dateOfBirth),
            specialization: res.specialization,
            experience: res.experience,
            phoneNumber: res.phoneNumber,
            email: res.email,
            address: res.address,
            city: res.city,
            postalCode: res.postalCode,
            description: res.description
          };

          this.cd.detectChanges();  // Force update

        },
        error: () => {
          this.errorMessage = 'Error loading doctor data.';
        }
      });

    }
  }

  onSubmit(form: NgForm): void {

    if (form.invalid) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.isEditMode) {

      const updateDto: UpdateDoctorDto = {
        DoctorId: this.doctor.doctorId,
        Name: this.doctor.name,
        Gender: this.doctor.gender,
        DateOfBirth: this.doctor.dateOfBirth,
        Specialization: this.doctor.specialization,
        Experience: Number(this.doctor.experience),
        PhoneNumber: this.doctor.phoneNumber,
        Email: this.doctor.email,
        Address: this.doctor.address,
        City: this.doctor.city,
        PostalCode: this.doctor.postalCode,
        Description: this.doctor.description
      };

      this.service.updateDoctor(updateDto).subscribe(() => {
        this.router.navigate(['/doctors']);
      });

    } else {

      const createDto: CreateDoctorDto = {
        Name: this.doctor.name,
        Gender: this.doctor.gender,
        DateOfBirth: this.doctor.dateOfBirth,
        Specialization: this.doctor.specialization,
        Experience: Number(this.doctor.experience),
        PhoneNumber: this.doctor.phoneNumber,
        Email: this.doctor.email,
        Address: this.doctor.address,
        City: this.doctor.city,
        PostalCode: this.doctor.postalCode,
        Description: this.doctor.description
      };

      this.service.createDoctor(createDto).subscribe(() => {
        this.router.navigate(['/doctors']);
      });

    }
  }

  formatDate(date: string): string {
    return new Date(date).toISOString().split('T')[0];
  }

  onCancel(): void {
    this.router.navigate(['/doctors']);
  }
}
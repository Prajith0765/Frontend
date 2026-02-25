import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Doctor } from '../../Services/Doctor/doctor';
import { Patient } from '../../Services/Patient/patient';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  doctorCount: number = 0;
  patientCount: number = 0;
  constructor
    (
    private Doctorservice: Doctor,
    private Patientservice: Patient,
    private cdr: ChangeDetectorRef
  ) { }
  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.Doctorservice.getDoctorCount().subscribe(count => {
      this.doctorCount = count;
      this.cdr.detectChanges(); 
      console.log('Doctor count loaded:', count);
    });

    this.Patientservice.getPatientCount().subscribe(count => {
      this.patientCount = count;
      this.cdr.detectChanges(); 
      console.log('Patient count loaded:', count);
    });
  }

}

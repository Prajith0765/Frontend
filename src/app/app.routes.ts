import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Login } from './Components/login/login';
import { Home } from './Components/home/home';
import { Patients } from './Components/patients/patients';
import { PatientForm } from './Components/patient-form/patient-form';
import { AuthGuard } from './guards/auth-guard';
import { Doctors } from './Components/Doctors/doctors';
import { DoctorForm } from './Components/doctor-form/doctor-form';

export const routes: Routes = [
    
    
    // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },


    {path: 'login', component: Login },

    {
        path: '', 
        component: Layout,
        canActivate: [AuthGuard], // Protect all child routes
        children:
        [
            {path:'home', component: Home},
            {path:'patients', component: Patients},
            { path: 'patients/add', component: PatientForm },
            // EDIT (SAME COMPONENT)
                { path: 'patients/edit/:id', component: PatientForm },
                { path: 'doctors', component: Doctors },
                { path: 'doctors/add', component: DoctorForm },
                { path: 'doctors/edit/:id', component: DoctorForm }
        ]
    }
];

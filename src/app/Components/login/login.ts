import { Router, RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { FormsModule, NgForm} from '@angular/forms';
import { routes } from '../../app.routes';
import { LoginDto } from '../../Models/Login/login-dto';
import { Auth } from '../../Services/Authenticate/auth';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  errorMessage: string | null = null;
  validationError: string | null = null;
  authError: string | null = null;
  LoginData: LoginDto ={
    username: '',
    password: ''
  };

  constructor(
    private auth: Auth,
    private router: Router) { }
  
  onSubmit(form: NgForm) {

  // Clear previous errors
  this.validationError = null;
  this.authError = null;

  if (form.invalid) {
    this.validationError = 'Please fill in all required fields.';
    return;
  }

  this.auth.login(this.LoginData).subscribe({

    next: (response) => {

      this.validationError = null;
      this.authError = null;

      this.auth.saveToken(response.token);
      this.router.navigate(['/home']);
      console.clear();  
      console.log('Login successful, token saved:', response.token);
    },

    error: () => {

      this.authError = 'Invalid username or password.';

      this.LoginData = {
        username: '',
        password: ''
      };

      form.resetForm();

      setTimeout(() => {
        this.authError = null;
      }, 3000);
    }
  });
}
  clearErrors() {
  this.validationError = null;

}
}

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../Services/Authenticate/auth';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

  constructor(private router: Router, private auth : Auth) {}
  logout() {
     // Remove JWT
    this.auth.removeToken();
    sessionStorage.clear();             // Optional
    this.router.navigateByUrl('/login', { replaceUrl: true });   // Redirect to login
}
}

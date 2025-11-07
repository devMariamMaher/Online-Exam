import { Component } from '@angular/core';
import { Welcome } from "./components/welcome/welcome";
import { AuthNavbar } from "./components/auth-navbar/auth-navbar";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [Welcome, AuthNavbar, RouterOutlet],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.scss',
})
export class AuthLayout {

}

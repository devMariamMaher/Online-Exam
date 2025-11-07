import { Routes } from '@angular/router';
import { AuthLayout } from './core/layout/authLayout/auth-layout';
import { Login } from './core/pages/login/login';
import { Register } from './core/pages/register/register';
import { ForgotPassword } from './core/pages/forgot-password/forgot-password';
import { VerifyOTP } from './core/pages/verify-otp/verify-otp';
import { CreatePassword } from './core/pages/create-password/create-password';

export const routes: Routes = [
  {path: '', component: AuthLayout, children:[
    {path:'', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login', component: Login, title: 'Login'},
    {path: 'register', component: Register, title: 'Register'},
    {path: 'forgotPassword', component: ForgotPassword, title: 'Forgot Password'},
    {path: 'verifyCode', component: VerifyOTP, title: 'Verify OTP'},
    {path: 'createPassword', component: CreatePassword, title: 'Create password'},
  ]}
];

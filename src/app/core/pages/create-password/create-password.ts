import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-password.html',
  styleUrl: './create-password.scss',
})
export class CreatePassword {
  showPassword = signal<boolean>(false);
  showConfirmPassword = signal<boolean>(false);

  confirmPass = viewChild<ElementRef>('confirmPass');

  createPasswordForm:FormGroup = new FormGroup({
    password: new FormControl('', Validators.required),
  })
}

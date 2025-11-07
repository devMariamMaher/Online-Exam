import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Flowbite } from './shared/services/flowbite/flowbite';
import { initFlowbite } from 'flowbite';
import { AuthLayout } from "./core/layout/authLayout/auth-layout";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthLayout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('onlineExam');

  constructor(private flowbiteService: Flowbite) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}

import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { AuthModalComponent } from '../auth-modal/auth-modal.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [NgIf, AuthModalComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})

export class LandingPageComponent {
  isModalVisible = false;

  openModal() {
    this.isModalVisible = true;
  }

  closeModal() {
    this.isModalVisible = false;
  }
}

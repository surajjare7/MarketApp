import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  providers: [UserService],
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.css']
})
export class AuthModalComponent {
  @Output() close = new EventEmitter<void>();

  authForm: FormGroup;
  isLoginMode = true;
  users: any[] = [];
  payload: any = {};

  // constructor(private fb: FormBuilder, private userService: UserService) {
    constructor(private fb: FormBuilder) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['']
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    if (this.isLoginMode) {
      this.authForm.removeControl('confirmPassword');
    } else {
      this.authForm.addControl('confirmPassword', this.fb.control('', Validators.required));
    }
  }

  onSubmit() {
    if (this.authForm.invalid) return;
    const { email, password, confirmPassword } = this.authForm.value;
    if (!this.isLoginMode && password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // if (this.isLoginMode) {
    //   console.log('Logging in...', this.authForm.value);
    //   this.payload = { email, password };
    //   console.log(this.payload);
      
    //   this.userService.login(this.payload).subscribe(
    //     response => {
    //       console.log('Login successful:', response);
    //       this.close.emit();
    //     },
    //     error => {
    //       console.error('Login failed:', error);
    //       alert('Login failed. Please try again.');
    //     }
    //   );
    // } else {
    //   console.log('Registering...', this.authForm.value);
    //   this.close.emit();
    // }
  }

  closeModal() {
    this.close.emit();
  }
}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

// No se importa RegistroDialogComponent aquí para el imports (sólo se abre desde código)
import { RegistroDialogComponent } from '../../modals/register/register-componet';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-login',
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule
  ],
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog   // <-- Aquí está el servicio inyectado
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  abrirRegistro() {
    this.dialog.open(RegistroDialogComponent, {
      width: '90vw',
  height: '80vh',
  maxWidth: '1088px',
  maxHeight: '800px',
  panelClass: 'custom-dialog-panel',
  disableClose: true
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Login data:', this.loginForm.value);
      // Aquí irían tus llamadas al servicio de autenticación
    }
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }

  getEmailErrorMessage() {
    if (this.loginForm.get('email')?.hasError('required')) {
      return 'El email es requerido';
    }
    return this.loginForm.get('email')?.hasError('email') ? 'Email no válido' : '';
  }

  getPasswordErrorMessage() {
    if (this.loginForm.get('password')?.hasError('required')) {
      return 'La contraseña es requerida';
    }
    return this.loginForm.get('password')?.hasError('minlength') ? 'Mínimo 6 caracteres' : '';
  }
}

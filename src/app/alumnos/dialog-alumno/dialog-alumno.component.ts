import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Alumno } from '../../services/api';

@Component({
  selector: 'app-dialog-alumno',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './dialog-alumno.component.html',
  styleUrl: './dialog-alumno.component.css',
})
export class DialogAlumnoComponent {
  public alumno = {
    name: '',
    age: 0,
    email: '',
    phone: '',
  };

  public titulo = '';

  constructor(
    public dialogRef: MatDialogRef<DialogAlumnoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { alumno: Alumno | null }
  ) {
    if (data.alumno) {
      this.alumno = {
        name: data.alumno.name,
        age: data.alumno.age,
        email: data.alumno.email || '',
        phone: data.alumno.phone || ''
      };
      this.titulo = 'Editar Alumno';
    } else {
      this.titulo = 'Agregar Nuevo Alumno';
    }
  }

  public guardar(): void {
    if (this.alumno.name.trim() && this.alumno.age > 0) {
      const payload = {
        name: this.alumno.name.trim(),
        age: Number(this.alumno.age),
        email: this.alumno.email?.trim() || undefined,
        phone: this.alumno.phone?.trim() || undefined,
      };
      this.dialogRef.close(payload);
    } else {
      alert('Por favor completa todos los campos correctamente');
    }
  }

  public cancelar(): void {
    this.dialogRef.close();
  }
}

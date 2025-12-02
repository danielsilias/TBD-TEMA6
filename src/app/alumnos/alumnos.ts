import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ApiService, Alumno } from '../services/api';
import { DialogAlumnoComponent } from './dialog-alumno/dialog-alumno.component';

@Component({
  selector: 'app-alumnos',
  standalone: true,
  styleUrl: 'alumnos.css',
  templateUrl: 'alumnos.html',
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatTooltipModule],
})
export class Alumnos implements OnInit {
  public displayedColumns: string[] = ['id', 'name', 'age', 'email', 'phone', 'acciones'];
  public dataSource: Alumno[] = [];

  constructor(
    private apiservice: ApiService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarAlumnos();
  }

  public cargarAlumnos(): void {
    this.apiservice.getAlumnos().subscribe({
      next: (data: Alumno[]) => {
        this.dataSource = data;
        console.log('¡Alumnos cargados exitosamente', this.dataSource);
      },
      error: (err) => {
        console.log('Error al cargar los alumnos', err);
      },
    });
  }

  public abrirDialogoAgregar(): void {
    const dialogRef = this.dialog.open(DialogAlumnoComponent, {
      width: '400px',
      data: { alumno: null }
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) {
        this.apiservice.agregarAlumno(resultado);
      }
    });
  }

  public abrirDialogoEditar(alumno: Alumno): void {
    const dialogRef = this.dialog.open(DialogAlumnoComponent, {
      width: '400px',
      data: { alumno }
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) {
        this.apiservice.editarAlumno(alumno.id, resultado);
      }
    });
  }

  public eliminarAlumno(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este alumno?')) {
      this.apiservice.eliminarAlumno(id);
    }
  }
}

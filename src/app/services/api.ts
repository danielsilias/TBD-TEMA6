import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Alumno {
  id: number;
  name: string;
  age: number;
  email?: string;
  phone?: string;
}

const STORAGE_KEY = 'alumnos_local';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private alumnos: Alumno[] = [
    { id: 1, name: 'Juan Pérez', age: 20, email: 'juan@example.com', phone: '555-1234' },
    { id: 2, name: 'María García', age: 22, email: 'maria@example.com', phone: '555-5678' },
    { id: 3, name: 'Carlos López', age: 21, email: 'carlos@example.com', phone: '555-9012' },
    { id: 4, name: 'Ana Martínez', age: 20, email: 'ana@example.com', phone: '555-3456' },
    { id: 5, name: 'Pedro Rodríguez', age: 23, email: 'pedro@example.com', phone: '555-7890' },
  ];

  private alumnosSubject = new BehaviorSubject<Alumno[]>(this.loadFromStorage());

  constructor() {}

  private loadFromStorage(): Alumno[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as Alumno[];
      }
    } catch (e) {
      console.warn('No se pudo leer localStorage, usando datos por defecto', e);
    }
    this.saveToStorage(this.alumnos);
    return [...this.alumnos];
  }

  private saveToStorage(list: Alumno[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage', e);
    }
  }

  public getAlumnos(): Observable<Alumno[]> {
    return this.alumnosSubject.asObservable();
  }

  public agregarAlumno(alumno: Omit<Alumno, 'id'>): void {
    const current = this.alumnosSubject.getValue();
    const nuevoId = Math.max(...current.map(a => a.id), 0) + 1;
    const nuevoAlumno: Alumno = { ...alumno, id: nuevoId } as Alumno;
    const next = [...current, nuevoAlumno];
    this.alumnosSubject.next(next);
    this.saveToStorage(next);
  }

  public editarAlumno(id: number, alumno: Omit<Alumno, 'id'>): void {
    const current = this.alumnosSubject.getValue();
    const next = current.map(a => (a.id === id ? { ...a, ...alumno } : a));
    this.alumnosSubject.next(next);
    this.saveToStorage(next);
  }

  public eliminarAlumno(id: number): void {
    const current = this.alumnosSubject.getValue();
    const next = current.filter(a => a.id !== id);
    this.alumnosSubject.next(next);
    this.saveToStorage(next);
  }
}

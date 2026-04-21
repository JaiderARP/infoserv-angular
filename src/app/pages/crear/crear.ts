import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-crear',
  imports: [CommonModule, FormsModule],
  templateUrl: './crear.html',
  styleUrl: './crear.css'
})
export class Crear {
  formulario = {
    nombre: '',
    categoria: '',
    descripcion: '',
    descripcionCompleta: '',
    imagen: ''
  };

  mensajeError = '';
  mensajeExito = '';

  constructor(
    private serviciosService: ServiciosService,
    private router: Router
  ) {}

  crearServicio(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (
      !this.formulario.nombre.trim() ||
      !this.formulario.categoria.trim() ||
      !this.formulario.descripcion.trim() ||
      !this.formulario.descripcionCompleta.trim() ||
      !this.formulario.imagen.trim()
    ) {
      this.mensajeError = 'Todos los campos son obligatorios.';
      return;
    }

    this.serviciosService.crearServicio({
      nombre: this.formulario.nombre.trim(),
      categoria: this.formulario.categoria.trim(),
      descripcion: this.formulario.descripcion.trim(),
      descripcionCompleta: this.formulario.descripcionCompleta.trim(),
      imagen: this.formulario.imagen.trim()
    });

    this.mensajeExito = 'El servicio fue creado correctamente.';

    this.formulario = {
      nombre: '',
      categoria: '',
      descripcion: '',
      descripcionCompleta: '',
      imagen: ''
    };

    setTimeout(() => {
      this.router.navigate(['/servicios']);
    }, 1500);
  }
}
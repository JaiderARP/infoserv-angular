import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  formulario = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  errores = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  enviado = false;

  enviarFormulario(): void {
    this.limpiarErrores();

    let valido = true;

    if (!this.formulario.nombre.trim()) {
      this.errores.nombre = 'El nombre es obligatorio';
      valido = false;
    }

    if (!this.formulario.correo.trim()) {
      this.errores.correo = 'El correo electrónico es obligatorio';
      valido = false;
    } else if (!this.validarCorreo(this.formulario.correo)) {
      this.errores.correo = 'El correo electrónico no es válido';
      valido = false;
    }

    if (!this.formulario.mensaje.trim()) {
      this.errores.mensaje = 'El mensaje es obligatorio';
      valido = false;
    }

    if (!valido) return;

    this.enviado = true;
  }

  private limpiarErrores(): void {
    this.errores = {
      nombre: '',
      correo: '',
      mensaje: ''
    };
  }

  private validarCorreo(correo: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  }
}
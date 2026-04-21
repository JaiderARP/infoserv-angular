import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Servicio, ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-favoritos',
  imports: [CommonModule, RouterLink],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css'
})
export class Favoritos implements OnInit {
  favoritos: Servicio[] = [];
  mensajeToast = '';
  mostrarToast = false;

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.cargarFavoritos();
  }

  cargarFavoritos(): void {
    this.favoritos = this.serviciosService.obtenerFavoritos();
  }

  quitarFavorito(id: number): void {
    this.serviciosService.toggleFavorito(id);
    this.cargarFavoritos();

    this.mensajeToast = 'Servicio eliminado de favoritos';
    this.mostrarToast = true;

    setTimeout(() => {
      this.mostrarToast = false;
    }, 2200);
  }
}
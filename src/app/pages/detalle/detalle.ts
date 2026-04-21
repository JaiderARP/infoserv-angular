import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Servicio, ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle implements OnInit {
  servicio?: Servicio;
  mensajeToast = '';
  mostrarToast = false;

  constructor(
    private route: ActivatedRoute,
    private serviciosService: ServiciosService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.servicio = this.serviciosService.obtenerServicioPorId(id);
  }

  toggleFavorito(): void {
    if (!this.servicio) return;

    const agregado = this.serviciosService.toggleFavorito(this.servicio.id);

    this.mensajeToast = agregado
      ? 'Servicio agregado a favoritos'
      : 'Servicio eliminado de favoritos';

    this.mostrarToast = true;

    setTimeout(() => {
      this.mostrarToast = false;
    }, 2200);
  }

  esFavorito(id: number): boolean {
    return this.serviciosService.esFavorito(id);
  }
}
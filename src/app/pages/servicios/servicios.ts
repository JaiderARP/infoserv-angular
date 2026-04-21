import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Servicio, ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule, RouterLink],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios implements OnInit {
  servicios: Servicio[] = [];
  serviciosFiltrados: Servicio[] = [];
  categorias: string[] = [];
  categoriaActiva = 'Todos';

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.cargarServicios();
    this.categorias = this.serviciosService.obtenerCategorias();
  }

  cargarServicios(): void {
    this.servicios = this.serviciosService.obtenerServicios();
    this.filtrarPorCategoria(this.categoriaActiva);
  }

  filtrarPorCategoria(categoria: string): void {
    this.categoriaActiva = categoria;

    if (categoria === 'Todos') {
      this.serviciosFiltrados = this.servicios;
      return;
    }

    this.serviciosFiltrados = this.servicios.filter(
      servicio => servicio.categoria === categoria
    );
  }

  eliminarServicio(id: number): void {
    const confirmar = confirm('¿Deseas eliminar este servicio?');
    if (!confirmar) return;

    this.serviciosService.eliminarServicio(id);
    this.cargarServicios();
  }
}
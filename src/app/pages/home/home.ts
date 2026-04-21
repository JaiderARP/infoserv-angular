import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  serviciosDestacados = [
    {
      id: 1,
      nombre: 'Desarrollo Web',
      descripcion: 'Creación de sitios web modernos y adaptados para tus necesidades.',
      color: 'card-accent-1'
    },
    {
      id: 2,
      nombre: 'Marketing Digital',
      descripcion: 'Estrategias de marketing para aumentar tu presencia online.',
      color: 'card-accent-2'
    },
    {
      id: 3,
      nombre: 'Gestión de Proyectos',
      descripcion: 'Metodologías ágiles y tradicionales para llevar tus proyectos al éxito.',
      color: 'card-accent-3'
    }
  ];
}
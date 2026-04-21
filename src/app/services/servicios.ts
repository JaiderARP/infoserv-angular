import { Injectable } from '@angular/core';

export interface Servicio {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  descripcionCompleta: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {
  private readonly STORAGE_KEYS = {
    favoritos: 'infoserv_favoritos',
    creados: 'infoserv_creados',
    eliminados: 'infoserv_eliminados'
  };

  private serviciosBase: Servicio[] = [
    {
      id: 1,
      nombre: 'Desarrollo Web',
      categoria: 'Tecnología',
      descripcion: 'Creación de sitios web modernos y adaptados para tus necesidades.',
      descripcionCompleta: 'Desarrollamos sitios web modernos, responsivos y optimizados para diferentes tipos de negocio. Nuestro servicio incluye diseño atractivo, estructura clara, accesibilidad y adaptación a dispositivos móviles.',
      imagen: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 2,
      nombre: 'Marketing Digital',
      categoria: 'Marketing',
      descripcion: 'Estrategias de marketing para aumentar tu presencia online.',
      descripcionCompleta: 'Diseñamos estrategias digitales para mejorar la visibilidad de tu marca, atraer clientes potenciales y fortalecer tu presencia en redes y buscadores.',
      imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 3,
      nombre: 'Consultoría IT',
      categoria: 'Consultoría',
      descripcion: 'Asesoría técnica y mejora de procesos TI.',
      descripcionCompleta: 'Brindamos consultoría en procesos tecnológicos, optimización de recursos digitales, selección de herramientas y acompañamiento en la toma de decisiones técnicas.',
      imagen: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 4,
      nombre: 'Gestión de Proyectos',
      categoria: 'Gestión',
      descripcion: 'Metodologías ágiles y tradicionales para proyectos exitosos.',
      descripcionCompleta: 'Apoyamos la planificación, seguimiento y control de proyectos mediante metodologías ágiles y tradicionales, orientadas al cumplimiento de metas y tiempos.',
      imagen: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 5,
      nombre: 'Branding',
      categoria: 'Marketing',
      descripcion: 'Diseño de imagen y posicionamiento de marca.',
      descripcionCompleta: 'Construimos identidades visuales sólidas y estrategias de posicionamiento para que tu marca conecte mejor con su público y destaque frente a la competencia.',
      imagen: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  private leerStorage<T>(clave: string, valorPorDefecto: T): T {
    try {
      const data = localStorage.getItem(clave);
      return data ? JSON.parse(data) : valorPorDefecto;
    } catch {
      return valorPorDefecto;
    }
  }

  private guardarStorage(clave: string, valor: unknown): void {
    localStorage.setItem(clave, JSON.stringify(valor));
  }

  obtenerServicios(): Servicio[] {
    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);
    const eliminados = this.leerStorage<number[]>(this.STORAGE_KEYS.eliminados, []);

    return [...this.serviciosBase, ...creados].filter(
      (servicio) => !eliminados.includes(servicio.id)
    );
  }

  obtenerServicioPorId(id: number): Servicio | undefined {
    return this.obtenerServicios().find(servicio => servicio.id === id);
  }

  obtenerCategorias(): string[] {
    return ['Todos', 'Tecnología', 'Marketing', 'Consultoría', 'Gestión'];
  }

  crearServicio(servicio: Omit<Servicio, 'id'>): void {
    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);

    const nuevoServicio: Servicio = {
      id: Date.now(),
      ...servicio
    };

    creados.push(nuevoServicio);
    this.guardarStorage(this.STORAGE_KEYS.creados, creados);
  }

  eliminarServicio(id: number): void {
    const creados = this.leerStorage<Servicio[]>(this.STORAGE_KEYS.creados, []);
    const creadosActualizados = creados.filter(servicio => servicio.id !== id);

    if (creados.length !== creadosActualizados.length) {
      this.guardarStorage(this.STORAGE_KEYS.creados, creadosActualizados);
    } else {
      const eliminados = this.leerStorage<number[]>(this.STORAGE_KEYS.eliminados, []);
      if (!eliminados.includes(id)) {
        eliminados.push(id);
        this.guardarStorage(this.STORAGE_KEYS.eliminados, eliminados);
      }
    }

    const favoritos = this.obtenerFavoritosIds().filter(favoritoId => favoritoId !== id);
    this.guardarStorage(this.STORAGE_KEYS.favoritos, favoritos);
  }

  obtenerFavoritosIds(): number[] {
    return this.leerStorage<number[]>(this.STORAGE_KEYS.favoritos, []);
  }

  esFavorito(id: number): boolean {
    return this.obtenerFavoritosIds().includes(id);
  }

  toggleFavorito(id: number): boolean {
    const favoritos = this.obtenerFavoritosIds();

    if (favoritos.includes(id)) {
      const actualizados = favoritos.filter(favoritoId => favoritoId !== id);
      this.guardarStorage(this.STORAGE_KEYS.favoritos, actualizados);
      return false;
    }

    favoritos.push(id);
    this.guardarStorage(this.STORAGE_KEYS.favoritos, favoritos);
    return true;
  }

  obtenerFavoritos(): Servicio[] {
    const favoritosIds = this.obtenerFavoritosIds();
    return this.obtenerServicios().filter(servicio => favoritosIds.includes(servicio.id));
  }
}
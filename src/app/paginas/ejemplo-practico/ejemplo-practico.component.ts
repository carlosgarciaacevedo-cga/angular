import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ejemplo-practico',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ejemplo-practico.component.html',
  styleUrls: ['./ejemplo-practico.component.css']
})
export class EjemploPracticoComponent {
  nuevaTarea: string = '';
  tareas: string[] = ['Estudiar Angular', 'Leer el tutorial', 'Hacer la práctica'];

  agregarTarea() {
    if (this.nuevaTarea.trim() !== '') {
      this.tareas.push(this.nuevaTarea);
      this.nuevaTarea = '';
    }
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}

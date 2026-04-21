import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { map, startWith, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';

interface Medicamento {
  id: number;
  nombre: string;
  presentacion: string;
  composicion: string;
  contenido: string;
  imagen: string;
}

@Component({
  selector: 'app-medicine-search',
  standalone: true,
  templateUrl: './medicine-search-component.html',
  styleUrls: ['./medicine-search-component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatIconModule,
    MatOptionModule,
    MatButtonModule
  ]
})
export class MedicineSearchComponent implements OnInit, OnDestroy {
  searchControl = new FormControl('');
  filteredMedicamentos!: Observable<Medicamento[]>;
  private destroy$ = new Subject<void>();

  medicamentos: Medicamento[] = [
    {
      id: 1,
      nombre: 'Ferranina Fol Grageas',
      presentacion: '1 Caja, 60 Grageas',
      composicion: 'Vitamina B9 (Ácido Fólico) | Hierro',
      contenido: '60 grageas',
      imagen: 'assets/images/Imagen_53.png'
    },
    {
      id: 2,
      nombre: 'Ferranina Complex Tabletas',
      presentacion: '1 Caja, 1 Envase(s) de burbuja, 30 Tabletas',
      composicion: 'Vitamina B9 (Ácido Fólico) | Complejo B | Vitamina B2 (Rivoflavina) | Vitamina B3 (Nicotínico, Ácido,...)',
      contenido: '30 tabletas',
      imagen: './assets/images/med_02.png'
    },
    {
      id: 3,
      nombre: 'Ferrexel',
      presentacion: '1 Caja, 1 Envase(s) de burbuja, 60 Cápsulas, 0.585 Miligramos',
      composicion: 'Hierro liposomado y ácido fólico',
      contenido: '60 cápsulas',
      imagen: './assets/images/Imagen_52.png'
    },
    {
      id: 4,
      nombre: 'Ferricol Suspensión',
      presentacion: '1 Frasco con pipeta dosificadora, 45mL, 600/10 mg/mg',
      composicion: 'Hierro | Ácido Fólico',
      contenido: '45mL',
      imagen: './assets/images/Imagen_53.png'
    },
    {
      id: 5,
      nombre: 'Paracetamol',
      presentacion: '1 Caja, 20 Tabletas, 500mg',
      composicion: 'Paracetamol',
      contenido: '20 tabletas',
      imagen: './assets/images/Imagen-55.png'
    },
    {
      id: 6,
      nombre: 'Ibuprofeno',
      presentacion: '1 Caja, 24 Cápsulas, 400mg',
      composicion: 'Ibuprofeno',
      contenido: '24 cápsulas',
      imagen: './assets/images/Imagen_53.png'
    },
    {
      id: 7,
      nombre: 'Aspirina',
      presentacion: '1 Frasco, 100 Tabletas, 325mg',
      composicion: 'Ácido acetilsalicílico',
      contenido: '100 tabletas',
      imagen: './assets/images/Imagen_53.png'
    }
  ];

  ngOnInit(): void {
    this.initializeSearch();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeSearch(): void {
    this.filteredMedicamentos = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300), // Esperar 300ms después del último cambio
      distinctUntilChanged(), // Solo procesar si el valor cambió
      map(value => this._filter(this.getSearchValue(value))),
      takeUntil(this.destroy$)
    );
  }

  private getSearchValue(value: string | Medicamento | null): string {
    if (typeof value === 'string') {
      return value;
    }
    if (value && typeof value === 'object' && 'nombre' in value) {
      return value.nombre;
    }
    return '';
  }

  private _filter(value: string): Medicamento[] {
    if (!value || value.trim().length === 0) {
      return this.medicamentos;
    }

    const filterValue = value.toLowerCase().trim();
    return this.medicamentos.filter(medicamento =>
      medicamento.nombre.toLowerCase().includes(filterValue) ||
      medicamento.composicion.toLowerCase().includes(filterValue) ||
      medicamento.presentacion.toLowerCase().includes(filterValue)
    );
  }

  onMedicamentoSelected(medicamento: Medicamento): void {
    console.log('Medicamento seleccionado:', medicamento);
    this.searchControl.setValue(medicamento.nombre);
    // Aquí puedes emitir un evento o llamar a un servicio
    this.procesarSeleccion(medicamento);
  }

  displayFn = (medicamento: Medicamento | null): string => {
    return medicamento && medicamento.nombre ? medicamento.nombre : '';
  };
  
  ejecutarBusqueda(): void {
    const searchValue = this.getSearchValue(this.searchControl.value);
    console.log('Ejecutando búsqueda:', searchValue);
    
    if (searchValue.trim().length > 0) {
      // Aquí puedes implementar la lógica de búsqueda
      const resultados = this._filter(searchValue);
      console.log('Resultados encontrados:', resultados.length);
      
      // Si hay un solo resultado, seleccionarlo automáticamente
      if (resultados.length === 1) {
        this.onMedicamentoSelected(resultados[0]);
      }
    }
  }

  limpiarBusqueda(): void {
    this.searchControl.setValue('');
    this.searchControl.markAsUntouched();
    console.log('Búsqueda limpiada');
  }

  private procesarSeleccion(medicamento: Medicamento): void {
    // Aquí puedes agregar la lógica adicional cuando se selecciona un medicamento
    // Por ejemplo: navegar a otra página, mostrar detalles, etc.
    console.log('Procesando selección de:', medicamento.nombre);
  }
}
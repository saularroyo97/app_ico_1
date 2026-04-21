// star-rating-component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'star-rating',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './star-rating-component.html',
  styleUrls: ['./star-rating-component.css']
})
export class StarRatingComponent {
  @Output() ratingSubmitted = new EventEmitter<{rating: number, comment: string, wantsSurvey: boolean}>();
  @Output() ratingChange = new EventEmitter<number>(); // ✅ NUEVO: Event emitter para cuando cambia la calificación
  
  currentState = 0; // 0: estrellas, 1: comentario, 2: dialog de encuesta
  selectedRating = 0;
  comment = '';

  ratings = [
    { id: 1, name: 'Terrible' },
    { id: 2, name: 'Bad' },
    { id: 3, name: 'OK' },
    { id: 4, name: 'Good' },
    { id: 5, name: 'Excellent' }
  ];

  onRate(value: number) {
    this.selectedRating = value;
    this.ratingChange.emit(value); // ✅ NUEVO: Emitir el evento cuando se selecciona una estrella
    setTimeout(() => {
      this.currentState = 1;
    }, 300);
  }

  getRatingText(): string {
    const rating = this.ratings.find(r => r.id === this.selectedRating);
    return rating ? rating.name : '';
  }

  getStarsArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  cancel() {
    this.currentState = 0;
    this.selectedRating = 0;
    this.comment = '';
    this.resetRadioButtons();
  }

  // Cambiar a mostrar el dialog interno en lugar de abrir Material Dialog
  submit() {
    this.currentState = 2; // Mostrar el dialog de encuesta
  }

  // Métodos para el dialog de encuesta
  onNoThanks(): void {
    this.ratingSubmitted.emit({
      rating: this.selectedRating,
      comment: this.comment,
      wantsSurvey: false
    });
    this.resetComponent();
  }
  
  onYesSurvey(): void {
    this.ratingSubmitted.emit({
      rating: this.selectedRating,
      comment: this.comment,
      wantsSurvey: true
    });
    this.resetComponent();
  }

  private resetComponent() {
    this.currentState = 0;
    this.selectedRating = 0;
    this.comment = '';
    this.resetRadioButtons();
  }

  private resetRadioButtons() {
    const radioButtons = document.querySelectorAll('input[name="rating"]') as NodeListOf<HTMLInputElement>;
    radioButtons.forEach(radio => radio.checked = false);
  }
}
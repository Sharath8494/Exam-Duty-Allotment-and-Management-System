import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonBadge,
  IonButton,
  IonIcon,
  IonLabel,
  IonAvatar,
  IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  mailOutline,
  callOutline,
  businessOutline,
  createOutline,
  trashOutline,
  eyeOutline,
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

export interface FacultyData {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  role: string;
  department: string;
  profile_picture?: string;
  is_email_verified?: boolean;
  created_at?: string;
  status?: 'active' | 'inactive';
}

export interface FacultyAction {
  type: 'edit' | 'delete' | 'view' | 'activate' | 'deactivate';
  data: FacultyData;
}

@Component({
  selector: 'app-faculty-card',
  templateUrl: './faculty-card.component.html',
  styleUrls: ['./faculty-card.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBadge,
    IonButton,
    IonIcon,
    IonLabel,
    IonAvatar,
    IonChip
  ]
})
export class FacultyCardComponent {
  @Input() faculty!: FacultyData;
  @Input() showActions: boolean = true;
  @Input() loading: boolean = false;
  @Input() animated: boolean = true;
  @Input() compact: boolean = false;

  @Output() actionClicked = new EventEmitter<FacultyAction>();

  constructor() {
    addIcons({
      personOutline,
      mailOutline,
      callOutline,
      businessOutline,
      createOutline,
      trashOutline,
      eyeOutline,
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  onActionClick(actionType: 'edit' | 'delete' | 'view' | 'activate' | 'deactivate') {
    this.actionClicked.emit({
      type: actionType,
      data: this.faculty
    });
  }

  getInitials(): string {
    return this.faculty.name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  getRoleColor(): string {
    switch (this.faculty.role?.toLowerCase()) {
      case 'admin': return 'danger';
      case 'faculty': return 'primary';
      case 'hod': return 'warning';
      default: return 'medium';
    }
  }

  getStatusColor(): string {
    return this.faculty.status === 'active' ? 'success' : 'medium';
  }

  formatDate(dateString?: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}

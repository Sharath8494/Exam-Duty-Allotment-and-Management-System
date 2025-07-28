import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonIcon,
  IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  logOutOutline,
  settingsOutline,
  notificationsOutline,
  menuOutline,
  arrowBackOutline,
  refreshOutline
} from 'ionicons/icons';

export interface HeaderAction {
  type: 'logout' | 'settings' | 'notifications' | 'menu' | 'back' | 'refresh' | 'custom';
  icon: string;
  label?: string;
  customAction?: string;
}

@Component({
  selector: 'app-modern-header',
  templateUrl: './modern-header.component.html',
  styleUrls: ['./modern-header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonIcon,
    IonButtons
  ]
})
export class ModernHeaderComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() userType: 'admin' | 'faculty' = 'admin';
  @Input() showBackButton: boolean = false;
  @Input() translucent: boolean = true;
  @Input() leftActions: HeaderAction[] = [];
  @Input() rightActions: HeaderAction[] = [
    { type: 'logout', icon: 'log-out-outline', label: 'Logout' }
  ];

  @Output() actionClicked = new EventEmitter<HeaderAction>();

  constructor() {
    addIcons({
      logOutOutline,
      settingsOutline,
      notificationsOutline,
      menuOutline,
      arrowBackOutline,
      refreshOutline
    });
  }

  onActionClick(action: HeaderAction) {
    this.actionClicked.emit(action);
  }

  getHeaderClass(): string {
    return `modern-header ${this.userType}-header`;
  }

  getIconName(): string {
    switch (this.userType) {
      case 'admin': return 'settings-outline';
      case 'faculty': return 'library-outline';
      default: return 'person-outline';
    }
  }
}

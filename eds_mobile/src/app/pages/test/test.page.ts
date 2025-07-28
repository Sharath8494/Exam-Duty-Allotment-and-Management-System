import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardContent, 
  IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-test',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Test Page</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-card>
        <ion-card-content>
          <h2>🎉 Navigation Test Successful!</h2>
          <p>If you can see this page, routing is working correctly.</p>
          
          <ion-button expand="block" (click)="goToLogin()">
            Back to Login
          </ion-button>
          
          <ion-button expand="block" (click)="testAdminDashboard()" color="primary">
            Test Admin Dashboard
          </ion-button>
          
          <ion-button expand="block" (click)="testFacultyDashboard()" color="secondary">
            Test Faculty Dashboard
          </ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  `,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonButton
  ]
})
export class TestPage {
  constructor(private router: Router) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  testAdminDashboard() {
    console.log('🧪 Testing navigation to admin dashboard...');
    this.router.navigate(['/admin-dashboard']).then(success => {
      console.log('🧪 Admin dashboard navigation:', success ? 'SUCCESS' : 'FAILED');
    });
  }

  testFacultyDashboard() {
    console.log('🧪 Testing navigation to faculty dashboard...');
    this.router.navigate(['/faculty-dashboard']).then(success => {
      console.log('🧪 Faculty dashboard navigation:', success ? 'SUCCESS' : 'FAILED');
    });
  }
}

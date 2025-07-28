import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonButton,
  IonItem,
  IonLabel,
  IonText
} from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-debug-info',
  template: `
    <ion-card>
      <ion-card-header>
        <ion-card-title>Debug Information</ion-card-title>
      </ion-card-header>
      <ion-card-content>
        <ion-item lines="none">
          <ion-label>
            <h3>Platform</h3>
            <p>{{ debugInfo.platform }}</p>
          </ion-label>
        </ion-item>
        
        <ion-item lines="none">
          <ion-label>
            <h3>Is Native</h3>
            <p>{{ debugInfo.isNative ? 'Yes' : 'No' }}</p>
          </ion-label>
        </ion-item>
        
        <ion-item lines="none">
          <ion-label>
            <h3>Current User</h3>
            <p>{{ debugInfo.currentUser ? debugInfo.currentUser.email : 'Not logged in' }}</p>
          </ion-label>
        </ion-item>
        
        <ion-item lines="none">
          <ion-label>
            <h3>Has Token</h3>
            <p>{{ debugInfo.hasToken ? 'Yes' : 'No' }}</p>
          </ion-label>
        </ion-item>
        
        <ion-item lines="none">
          <ion-label>
            <h3>Storage Keys</h3>
            <p>{{ debugInfo.storageKeys ? debugInfo.storageKeys.join(', ') : 'None' }}</p>
          </ion-label>
        </ion-item>
        
        <ion-item lines="none">
          <ion-label>
            <h3>API URL</h3>
            <p>{{ debugInfo.apiUrl }}</p>
          </ion-label>
        </ion-item>
        
        <ion-button expand="block" (click)="refreshDebugInfo()" fill="outline">
          Refresh Debug Info
        </ion-button>
        
        <ion-button expand="block" (click)="clearStorage()" color="danger" fill="outline">
          Clear All Storage
        </ion-button>
        
        <ion-button expand="block" (click)="testConnection()" color="secondary" fill="outline">
          Test Backend Connection
        </ion-button>

        <ion-button expand="block" (click)="testNavigation()" color="tertiary" fill="outline">
          Test Navigation
        </ion-button>

        <ion-button expand="block" (click)="simulateLogin()" color="success" fill="outline">
          Simulate Login & Redirect
        </ion-button>

        <ion-button expand="block" (click)="forceRedirect()" color="warning" fill="outline">
          Force Redirect Test
        </ion-button>
        
        @if (connectionTest) {
          <ion-item lines="none">
            <ion-label>
              <h3>Connection Test</h3>
              <ion-text [color]="connectionTest.success ? 'success' : 'danger'">
                <p>{{ connectionTest.message }}</p>
              </ion-text>
            </ion-label>
          </ion-item>
        }
      </ion-card-content>
    </ion-card>
  `,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonItem,
    IonLabel,
    IonText
  ]
})
export class DebugInfoComponent implements OnInit {
  debugInfo: any = {
    platform: 'Loading...',
    isNative: false,
    currentUser: null,
    hasToken: false,
    storageKeys: [],
    apiUrl: 'http://localhost:3000/api/v1'
  };
  connectionTest: any = null;

  constructor(
    private authService: AuthService,
    private storageService: StorageService,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.refreshDebugInfo();
  }

  async refreshDebugInfo() {
    try {
      const storageInfo = await this.storageService.getStorageInfo();
      const currentUser = this.authService.currentUserValue;
      const token = this.authService.getToken();

      this.debugInfo = {
        platform: storageInfo?.platform || 'web',
        isNative: storageInfo?.isNative || false,
        currentUser: currentUser,
        hasToken: !!token,
        storageKeys: storageInfo?.availableKeys || [],
        apiUrl: 'http://localhost:3000/api/v1'
      };
    } catch (error) {
      console.error('Error refreshing debug info:', error);
      this.debugInfo = {
        platform: 'web',
        isNative: false,
        currentUser: null,
        hasToken: false,
        storageKeys: [],
        apiUrl: 'http://localhost:3000/api/v1',
        error: 'Failed to load debug info'
      };
    }
  }

  async clearStorage() {
    await this.storageService.clear();
    await this.authService.logout();
    await this.refreshDebugInfo();
    console.log('Storage cleared');
  }

  async testConnection() {
    try {
      // Test with a simple GET request to see if backend is reachable
      const response = await fetch('http://localhost:3000/api/v1/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401) {
        // 401 means backend is running but requires auth (which is expected)
        this.connectionTest = {
          success: true,
          message: 'Backend connection successful (authentication required)'
        };
      } else if (response.ok) {
        this.connectionTest = {
          success: true,
          message: 'Backend connection successful'
        };
      } else {
        this.connectionTest = {
          success: false,
          message: `Backend responded with status: ${response.status}`
        };
      }
    } catch (error) {
      this.connectionTest = {
        success: false,
        message: `Connection failed: ${error}`
      };
    }
  }

  testNavigation() {
    console.log('🧪 Testing navigation...');
    this.router.navigate(['/admin-dashboard']).then(success => {
      console.log('🧪 Navigation test result:', success ? 'SUCCESS' : 'FAILED');
      if (success) {
        console.log('🧪 Navigation worked! Going back to login...');
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      }
    });
  }

  simulateLogin() {
    console.log('🧪 Simulating login with admin user...');

    // Create a mock admin user
    const mockUser = {
      id: 1,
      name: 'Test Admin',
      email: 'admin@test.com',
      role: 'admin'
    };

    // Simulate the login redirect logic
    console.log('🧪 Simulating redirect for user:', mockUser);

    if (mockUser.role === 'admin') {
      console.log('🧪 Redirecting to admin dashboard...');
      this.router.navigate(['/admin-dashboard']).then(success => {
        console.log('🧪 Admin redirect result:', success ? 'SUCCESS' : 'FAILED');
      });
    } else if (mockUser.role === 'faculty') {
      console.log('🧪 Redirecting to faculty dashboard...');
      this.router.navigate(['/faculty-dashboard']).then(success => {
        console.log('🧪 Faculty redirect result:', success ? 'SUCCESS' : 'FAILED');
      });
    }
  }

  forceRedirect() {
    console.log('🧪 Force redirect test - Setting up admin user in localStorage...');

    // Create admin user in localStorage
    const adminUser = {
      id: 1,
      name: 'Test Admin',
      email: 'admin@test.com',
      role: 'admin'
    };

    localStorage.setItem('eds_user', JSON.stringify(adminUser));
    localStorage.setItem('eds_token', 'test-token');

    console.log('🧪 Admin user stored:', adminUser);
    console.log('🧪 Attempting redirect...');

    // Try to navigate to admin dashboard
    this.router.navigate(['/admin-dashboard']).then(success => {
      console.log('🧪 Force redirect navigation result:', success ? 'SUCCESS' : 'FAILED');
      if (success) {
        console.log('🧪 Navigation successful! Check if dashboard loads properly.');
      } else {
        console.log('🧪 Navigation failed - there might be a routing issue.');
      }
    });
  }
}

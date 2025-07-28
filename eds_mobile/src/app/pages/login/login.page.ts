import { Component, OnInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logInOutline, eyeOutline, eyeOffOutline, mailOutline, lockClosedOutline, libraryOutline } from 'ionicons/icons';
import { DebugInfoComponent } from '../../components/debug-info.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon,
    IonText,
    DebugInfoComponent
  ]
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  showPassword = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loadingController: LoadingController,
    private alertController: AlertController,
    private toastController: ToastController,
    private ngZone: NgZone
  ) {
    addIcons({ logInOutline, eyeOutline, eyeOffOutline, mailOutline, lockClosedOutline, libraryOutline });
    
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {
    // Check if user is already logged in
    if (this.authService.isAuthenticated()) {
      console.log('🔐 User already authenticated, redirecting...');
      this.redirectToDashboard();
    }
  }

  ionViewWillEnter() {
    // Also check when the view is about to enter
    if (this.authService.isAuthenticated()) {
      console.log('🔐 User authenticated on view enter, redirecting...');
      this.redirectToDashboard();
    }
  }

  async onSubmit() {
    if (this.loginForm.valid) {
      const loading = await this.loadingController.create({
        message: 'Logging in...',
        spinner: 'crescent'
      });
      await loading.present();

      const { email, password } = this.loginForm.value;
      console.log('🔐 Attempting login with:', { email, password: '***' });

      this.authService.login(email, password).subscribe({
        next: async (response) => {
          console.log('🔐 Login response:', response);
          await loading.dismiss();

          // Check if login was successful (either response.success or presence of user and token)
          if (response.user && response.token) {
            console.log('✅ Login successful, redirecting...');
            await this.showToast('Login successful!', 'success');

            // Store user data in localStorage immediately for dashboard access
            localStorage.setItem('eds_user', JSON.stringify(response.user));
            localStorage.setItem('eds_token', response.token);

            console.log('💾 Stored user data:', response.user);
            console.log('💾 Stored token:', response.token ? 'YES' : 'NO');

            // Redirect with a longer delay to ensure storage is complete
            setTimeout(() => {
              this.redirectToDashboard(response.user);
            }, 500);
          } else {
            console.log('❌ Login failed:', response.message || 'Invalid response format');
            await this.showAlert('Login Failed', response.message || 'Invalid credentials');
          }
        },
        error: async (error) => {
          console.error('❌ Login error:', error);
          await loading.dismiss();
          await this.showAlert('Login Failed', 'Invalid credentials or server error. Check console for details.');
        }
      });
    } else {
      await this.showAlert('Invalid Form', 'Please fill in all required fields correctly');
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  async forgotPassword() {
    const alert = await this.alertController.create({
      header: 'Forgot Password',
      message: 'Enter your email address to reset your password',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'Email address'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Send Reset Link',
          handler: (data) => {
            if (data.email) {
              this.sendResetLink(data.email);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  private async sendResetLink(email: string) {
    const loading = await this.loadingController.create({
      message: 'Sending reset link...',
      spinner: 'crescent'
    });
    await loading.present();

    this.authService.forgotPassword(email).subscribe({
      next: async (response) => {
        await loading.dismiss();
        await this.showToast('Reset link sent to your email', 'success');
      },
      error: async (error) => {
        await loading.dismiss();
        await this.showAlert('Error', 'Failed to send reset link');
      }
    });
  }

  private redirectToDashboard(user?: any) {
    // Use the passed user or get from auth service
    const currentUser = user || this.authService.currentUserValue;
    console.log('🔄 Redirecting user:', currentUser);
    console.log('🔄 User role:', currentUser?.role);

    // Use NgZone to ensure navigation happens in Angular's zone
    this.ngZone.run(() => {
      if (currentUser?.role === 'admin') {
        console.log('🔄 Navigating to admin dashboard...');
        this.router.navigate(['/admin-dashboard'], { replaceUrl: true }).then(success => {
          console.log('🔄 Navigation to admin dashboard:', success ? 'SUCCESS' : 'FAILED');
          if (!success) {
            console.error('🔄 Navigation failed - checking route configuration');
          }
        });
      } else if (currentUser?.role === 'faculty') {
        console.log('🔄 Navigating to faculty dashboard...');
        this.router.navigate(['/faculty-dashboard'], { replaceUrl: true }).then(success => {
          console.log('🔄 Navigation to faculty dashboard:', success ? 'SUCCESS' : 'FAILED');
          if (!success) {
            console.error('🔄 Navigation failed - checking route configuration');
          }
        });
      } else {
        console.log('🔄 Unknown role, navigating to faculty dashboard as default...');
        this.router.navigate(['/faculty-dashboard'], { replaceUrl: true }).then(success => {
          console.log('🔄 Navigation to default dashboard:', success ? 'SUCCESS' : 'FAILED');
          if (!success) {
            console.error('🔄 Navigation failed - checking route configuration');
          }
        });
      }
    });
  }

  private async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'top'
    });
    await toast.present();
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}

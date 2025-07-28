import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { AuthService, User } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticsCardComponent, StatisticData } from '../../components/shared/statistics-card/statistics-card.component';
import { ModernHeaderComponent, HeaderAction } from '../../components/shared/modern-header/modern-header.component';
import {
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonBadge,
  IonFab,
  IonFabButton,
  IonRefresher,
  IonRefresherContent,
  IonSegment,
  IonSegmentButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  analyticsOutline,
  peopleOutline,
  calendarOutline,
  documentTextOutline,
  settingsOutline,
  logOutOutline,
  addOutline,
  refreshOutline,
  statsChartOutline,
  libraryOutline,
  clipboardOutline
} from 'ionicons/icons';

interface AnalyticsOverview {
  totalFaculty: number;
  totalExams: number;
  totalDuties: number;
  completedExams: number;
  upcomingExams: number;
  facultyWithDuties: number;
  facultyWithoutDuties: number;
  avgDutiesPerFaculty: number;
}

interface DepartmentStat {
  department: string;
  faculty: number;
  duties: number;
  avgDuties: number;
}

interface QuickAction {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  route: string;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonItem,
    IonLabel,
    IonBadge,
    IonFab,
    IonFabButton,
    IonRefresher,
    IonRefresherContent,
    IonSegment,
    IonSegmentButton,
    StatisticsCardComponent,
    ModernHeaderComponent
  ]
})
export class AdminDashboardPage implements OnInit {
  currentUser: User | null = null;
  selectedSegment = 'overview';

  // Analytics data
  analyticsData = {
    overview: {
      totalFaculty: 0,
      totalExams: 0,
      totalDuties: 0,
      completedExams: 0,
      upcomingExams: 0,
      facultyWithDuties: 0,
      facultyWithoutDuties: 0,
      avgDutiesPerFaculty: 0
    } as AnalyticsOverview,
    departmentStats: [] as DepartmentStat[],
    recentActivities: [] as any[]
  };

  // Statistics cards data
  statisticsCards: StatisticData[] = [];

  // Header actions
  headerActions: HeaderAction[] = [
    { type: 'logout', icon: 'log-out-outline', label: 'Logout' }
  ];

  quickActions: QuickAction[] = [
    {
      title: 'Analytics',
      subtitle: 'View system insights',
      icon: 'analytics-outline',
      color: 'primary',
      route: '/admin/analytics'
    },
    {
      title: 'Manage Faculty',
      subtitle: 'Add, edit, or remove faculty',
      icon: 'people-outline',
      color: 'secondary',
      route: '/admin/manage-faculty'
    },
    {
      title: 'Manage Exams',
      subtitle: 'Create and manage exam dates',
      icon: 'calendar-outline',
      color: 'tertiary',
      route: '/admin/manage-exams'
    },
    {
      title: 'Reports',
      subtitle: 'Generate reports',
      icon: 'document-text-outline',
      color: 'success',
      route: '/admin/reports'
    },
    {
      title: 'Manual Assign',
      subtitle: 'Assign duties manually',
      icon: 'clipboard-outline',
      color: 'warning',
      route: '/admin/manual-assign'
    },
    {
      title: 'Settings',
      subtitle: 'System settings',
      icon: 'settings-outline',
      color: 'medium',
      route: '/admin/settings'
    }
  ];

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    addIcons({
      analyticsOutline,
      peopleOutline,
      calendarOutline,
      documentTextOutline,
      settingsOutline,
      logOutOutline,
      addOutline,
      refreshOutline,
      statsChartOutline,
      libraryOutline,
      clipboardOutline
    });
  }

  ngOnInit() {
    // Wait a moment for potential navigation from login
    setTimeout(() => {
      this.checkAuthAndLoad();
    }, 100);
  }

  onHeaderAction(action: HeaderAction) {
    switch (action.type) {
      case 'logout':
        this.logout();
        break;
      case 'refresh':
        this.doRefresh(null);
        break;
      default:
        console.log('Header action:', action);
    }
  }

  private updateStatisticsCards() {
    this.statisticsCards = [
      {
        value: this.analyticsData.overview.totalExams,
        label: 'Total Exams',
        icon: 'calendar-outline',
        color: 'primary',
        trend: { value: 12, direction: 'up' }
      },
      {
        value: this.analyticsData.overview.totalFaculty,
        label: 'Faculty Members',
        icon: 'people-outline',
        color: 'secondary',
        trend: { value: 5, direction: 'up' }
      },
      {
        value: this.analyticsData.overview.totalDuties,
        label: 'Total Duties',
        icon: 'clipboard-outline',
        color: 'success',
        trend: { value: 8, direction: 'up' }
      },
      {
        value: this.analyticsData.overview.completedExams,
        label: 'Completed',
        icon: 'checkmark-circle-outline',
        color: 'warning',
        trend: { value: 3, direction: 'down' }
      }
    ];
  }

  private checkAuthAndLoad() {
    // Check auth service first
    this.currentUser = this.authService.currentUserValue;

    // If no user from auth service, check localStorage directly
    if (!this.currentUser) {
      try {
        const storedUser = localStorage.getItem('eds_user');
        if (storedUser) {
          this.currentUser = JSON.parse(storedUser);
          console.log('🔐 Admin dashboard - Found user in localStorage:', this.currentUser);
        }
      } catch (error) {
        console.error('Error reading user from localStorage:', error);
      }
    }

    console.log('🔐 Admin dashboard - Current user:', this.currentUser);
    console.log('🔐 Admin dashboard - User role:', this.currentUser?.role);

    // Check if user is admin (allow both 'admin' and 'Admin' for flexibility)
    const userRole = this.currentUser?.role?.toLowerCase();
    if (!this.currentUser || userRole !== 'admin') {
      console.log('❌ Admin dashboard - Not authorized, redirecting to login');
      this.router.navigate(['/login']);
      return;
    }

    console.log('✅ Admin dashboard - User authorized, loading data');
    this.loadDashboardData();
  }

  async loadDashboardData() {
    const loading = await this.loadingController.create({
      message: 'Loading dashboard...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      // Load analytics overview
      const overviewResponse = await this.apiService.getAnalyticsOverview().toPromise();
      if (overviewResponse.success) {
        this.analyticsData.overview = overviewResponse.data;
      }

      // Load department stats (using available endpoint)
      const departmentResponse = await this.apiService.getAnalyticsOverview().toPromise();
      if (departmentResponse.success) {
        this.analyticsData.departmentStats = departmentResponse.data?.departments?.slice(0, 5) || []; // Top 5 departments
      }

      // Update statistics cards with new data
      this.updateStatisticsCards();

    } catch (error) {
      console.error('Error loading dashboard data:', error);
      await this.showToast('Failed to load dashboard data', 'danger');
    } finally {
      await loading.dismiss();
    }
  }

  async doRefresh(event: any) {
    try {
      await this.loadDashboardData();
      await this.showToast('Dashboard refreshed', 'success');
    } catch (error) {
      await this.showToast('Failed to refresh dashboard', 'danger');
    } finally {
      event.target.complete();
    }
  }

  onSegmentChanged(event: any) {
    this.selectedSegment = event.detail.value;
  }

  navigateToAction(action: any) {
    this.router.navigate([action.route]);
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          handler: async () => {
            await this.authService.logout();
            this.router.navigate(['/login']);
          }
        }
      ]
    });

    await alert.present();
  }

  trackByDepartment(index: number, item: DepartmentStat): string {
    return item.department;
  }

  trackByStatistic(index: number, item: StatisticData): string {
    return item.label;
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
}

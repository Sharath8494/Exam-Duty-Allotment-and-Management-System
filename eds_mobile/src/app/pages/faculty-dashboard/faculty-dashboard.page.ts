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
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonBadge,
  IonRefresher,
  IonRefresherContent,
  IonSegment,
  IonSegmentButton,
  IonList,
  IonCheckbox,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  calendarOutline,
  clipboardOutline,
  personOutline,
  logOutOutline,
  checkmarkCircleOutline,
  timeOutline,
  libraryOutline,
  documentTextOutline,
  refreshOutline
} from 'ionicons/icons';

interface ExamDate {
  id: number;
  exam_id: string;
  exam_name: string;
  exam_date: string;
  session: string;
  created_at: string;
}

interface UserSelection {
  selection_id: number;
  user_id: number;
  exam_id: string;
  exam_name: string;
  exam_date: string;
  duty_type: string;
  session: string;
  created_at: string;
}

interface DashboardStats {
  totalSelections: number;
  upcomingDuties: number;
  completedDuties: number;
  pendingSelections: number;
}

interface ExamSelection {
  selected: boolean;
  dutyType: string;
}

@Component({
  selector: 'app-faculty-dashboard',
  templateUrl: './faculty-dashboard.page.html',
  styleUrls: ['./faculty-dashboard.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonItem,
    IonLabel,
    IonBadge,
    IonRefresher,
    IonRefresherContent,
    IonSegment,
    IonSegmentButton,
    IonList,
    IonCheckbox,
    IonSelect,
    IonSelectOption,
    IonButton,
    StatisticsCardComponent,
    ModernHeaderComponent
  ]
})
export class FacultyDashboardPage implements OnInit {
  currentUser: User | null = null;
  selectedSegment = 'dashboard';
  
  // Dashboard data
  dashboardStats: DashboardStats = {
    totalSelections: 0,
    upcomingDuties: 0,
    completedDuties: 0,
    pendingSelections: 0
  };

  // Exam data
  availableExams: ExamDate[] = [];
  userSelections: UserSelection[] = [];
  selectedExams: { [key: string]: ExamSelection } = {};

  // Statistics cards data
  statisticsCards: StatisticData[] = [];

  // Header actions
  headerActions: HeaderAction[] = [
    { type: 'logout', icon: 'log-out-outline', label: 'Logout' }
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
      calendarOutline,
      clipboardOutline,
      personOutline,
      logOutOutline,
      checkmarkCircleOutline,
      timeOutline,
      libraryOutline,
      documentTextOutline,
      refreshOutline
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
        value: this.dashboardStats.totalSelections,
        label: 'My Selections',
        icon: 'checkmark-circle-outline',
        color: 'primary',
        trend: { value: 5, direction: 'up' }
      },
      {
        value: this.dashboardStats.upcomingDuties,
        label: 'Upcoming Duties',
        icon: 'calendar-outline',
        color: 'success',
        trend: { value: 2, direction: 'up' }
      },
      {
        value: this.dashboardStats.completedDuties,
        label: 'Completed',
        icon: 'trophy-outline',
        color: 'warning',
        trend: { value: 10, direction: 'up' }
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
          console.log('🔐 Faculty dashboard - Found user in localStorage:', this.currentUser);
        }
      } catch (error) {
        console.error('Error reading user from localStorage:', error);
      }
    }

    console.log('🔐 Faculty dashboard - Current user:', this.currentUser);
    console.log('🔐 Faculty dashboard - User role:', this.currentUser?.role);

    // Check if user is faculty (allow both 'faculty' and 'Faculty' for flexibility)
    const userRole = this.currentUser?.role?.toLowerCase();
    if (!this.currentUser || userRole !== 'faculty') {
      console.log('❌ Faculty dashboard - Not authorized, redirecting to login');
      this.router.navigate(['/login']);
      return;
    }

    console.log('✅ Faculty dashboard - User authorized, loading data');
    this.loadDashboardData();
  }

  async loadDashboardData() {
    const loading = await this.loadingController.create({
      message: 'Loading dashboard...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      // Load available exams
      const examsResponse = await this.apiService.getExamDates().toPromise();
      if (examsResponse.success) {
        this.availableExams = examsResponse.data;
        this.initializeSelections();
      }

      // Load user selections
      const selectionsResponse = await this.apiService.getUserSelections().toPromise();
      if (selectionsResponse.success) {
        this.userSelections = selectionsResponse.data.filter(
          (selection: UserSelection) => selection.user_id === this.currentUser?.id
        );
        this.updateDashboardStats();
        this.updateSelectedExams();

        // Update statistics cards with new data
        this.updateStatisticsCards();
      }

    } catch (error) {
      console.error('Error loading dashboard data:', error);
      await this.showToast('Failed to load dashboard data', 'danger');
    } finally {
      await loading.dismiss();
    }
  }

  initializeSelections() {
    this.availableExams.forEach(exam => {
      const key = `${exam.exam_id}_${exam.exam_date}_${exam.session}`;
      this.selectedExams[key] = {
        selected: false,
        dutyType: 'Exam Duty'
      };
    });
  }

  updateSelectedExams() {
    this.userSelections.forEach(selection => {
      const key = `${selection.exam_id}_${selection.exam_date}_${selection.session}`;
      if (this.selectedExams[key]) {
        this.selectedExams[key].selected = true;
        this.selectedExams[key].dutyType = selection.duty_type;
      }
    });
  }

  updateDashboardStats() {
    const now = new Date();
    this.dashboardStats.totalSelections = this.userSelections.length;
    this.dashboardStats.upcomingDuties = this.userSelections.filter(
      selection => new Date(selection.exam_date) > now
    ).length;
    this.dashboardStats.completedDuties = this.userSelections.filter(
      selection => new Date(selection.exam_date) <= now
    ).length;
    this.dashboardStats.pendingSelections = this.availableExams.filter(
      exam => new Date(exam.exam_date) > now
    ).length - this.dashboardStats.upcomingDuties;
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
    const newSegment = event.detail.value;

    if (newSegment === 'select') {
      // Navigate to the enhanced select exams page
      this.router.navigate(['/faculty/select-exams']);
      // Reset to dashboard segment
      this.selectedSegment = 'dashboard';
    } else {
      this.selectedSegment = newSegment;
    }
  }

  onExamSelectionChange(exam: ExamDate, event: any) {
    const key = `${exam.exam_id}_${exam.exam_date}_${exam.session}`;
    this.selectedExams[key].selected = event.detail.checked;
  }

  onDutyTypeChange(exam: ExamDate, dutyType: string) {
    const key = `${exam.exam_id}_${exam.exam_date}_${exam.session}`;
    this.selectedExams[key].dutyType = dutyType;
  }

  async submitSelections() {
    const selectedExamsList = Object.keys(this.selectedExams)
      .filter(key => this.selectedExams[key].selected)
      .map(key => {
        const [examId, examDate, session] = key.split('_');
        const exam = this.availableExams.find(e => 
          e.exam_id === examId && 
          e.exam_date === examDate && 
          e.session === session
        );
        return {
          exam_id: examId,
          exam_name: exam?.exam_name || '',
          exam_date: examDate,
          session: session,
          duty_type: this.selectedExams[key].dutyType
        };
      });

    if (selectedExamsList.length === 0) {
      await this.showToast('Please select at least one exam', 'warning');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirm Submission',
      message: `Submit ${selectedExamsList.length} exam selection(s)?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Submit',
          handler: () => this.processSubmission(selectedExamsList)
        }
      ]
    });

    await alert.present();
  }

  private async processSubmission(selections: any[]) {
    const loading = await this.loadingController.create({
      message: 'Submitting selections...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      for (const selection of selections) {
        await this.apiService.submitExamSelection(selection).toPromise();
      }
      
      await this.showToast('Selections submitted successfully', 'success');
      await this.loadDashboardData(); // Refresh data
      this.selectedSegment = 'dashboard'; // Switch to dashboard tab
      
    } catch (error) {
      console.error('Error submitting selections:', error);
      await this.showToast('Failed to submit selections', 'danger');
    } finally {
      await loading.dismiss();
    }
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

  private async showToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'top'
    });
    await toast.present();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  isExamPast(dateString: string): boolean {
    return new Date(dateString) < new Date();
  }

  getExamSelection(exam: ExamDate): ExamSelection {
    const key = `${exam.exam_id}_${exam.exam_date}_${exam.session}`;
    return this.selectedExams[key] || { selected: false, dutyType: 'Exam Duty' };
  }

  trackByExam(index: number, item: ExamDate): string {
    return `${item.exam_id}_${item.exam_date}_${item.session}`;
  }

  trackByStatistic(index: number, item: StatisticData): string {
    return item.label;
  }
}

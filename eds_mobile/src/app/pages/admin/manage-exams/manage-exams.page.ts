import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonFab,
  IonFabButton,
  IonModal,
  IonInput,
  IonDatetime,
  IonSelect,
  IonSelectOption,
  IonRefresher,
  IonRefresherContent,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonSegment,
  IonSegmentButton,
  IonSearchbar,
  IonCardSubtitle,
  IonSpinner
} from '@ionic/angular/standalone';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { addIcons } from 'ionicons';
import {
  addOutline,
  createOutline,
  trashOutline,
  calendarOutline,
  timeOutline,
  locationOutline,
  peopleOutline,
  searchOutline,
  filterOutline,
  refreshOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  eyeOutline
} from 'ionicons/icons';

interface ExamDate {
  id?: number;
  examId: string;
  examName: string;
  examDate: string;
  session: string;
  startTime: string;
  endTime: string;
  venue: string;
  department: string;
  semester: string;
  subject: string;
  maxFaculty: number;
  requiredFaculty: number;
  assignedFaculty: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdAt?: string;
  updatedAt?: string;
}

@Component({
  selector: 'app-manage-exams',
  templateUrl: './manage-exams.page.html',
  styleUrls: ['./manage-exams.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonFab,
    IonFabButton,
    IonModal,
    IonInput,
    IonDatetime,
    IonSelect,
    IonSelectOption,
    IonRefresher,
    IonRefresherContent,
    IonBadge,
    IonGrid,
    IonRow,
    IonCol,
    IonSegment,
    IonSegmentButton,
    IonSearchbar,
    IonCardSubtitle,
    IonSpinner
  ]
})
export class ManageExamsPage implements OnInit {
  examDates: ExamDate[] = [];
  filteredExams: ExamDate[] = [];
  selectedSegment = 'all';
  searchTerm = '';
  isModalOpen = false;
  isEditMode = false;
  currentExam: ExamDate = this.getEmptyExam();
  isLoading = false;
  
  sessions = ['Morning', 'Afternoon', 'Evening'];
  departments = ['CSE', 'ECE', 'ME', 'CE', 'EEE', 'IT'];
  semesters = ['1', '2', '3', '4', '5', '6', '7', '8'];

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({
      addOutline,
      createOutline,
      trashOutline,
      calendarOutline,
      timeOutline,
      locationOutline,
      peopleOutline,
      searchOutline,
      filterOutline,
      refreshOutline,
      checkmarkCircleOutline,
      closeCircleOutline,
      eyeOutline
    });
  }

  ngOnInit() {
    this.loadExamDates();
  }

  async loadExamDates() {
    this.isLoading = true;
    try {
      // Use your actual API endpoint
      const response = await firstValueFrom(this.apiService.getExamDates());
      this.examDates = response || [];

      // If no data from API, use mock data for development
      if (this.examDates.length === 0) {
        this.examDates = this.getMockExamDates();
      }

      this.filterExams();
    } catch (error) {
      console.error('Error loading exam dates:', error);
      // Fallback to mock data if API fails
      this.examDates = this.getMockExamDates();
      this.filterExams();
    } finally {
      this.isLoading = false;
    }
  }

  filterExams() {
    let filtered = [...this.examDates];

    // Filter by segment
    if (this.selectedSegment !== 'all') {
      filtered = filtered.filter(exam => exam.status === this.selectedSegment);
    }

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(exam =>
        exam.examName.toLowerCase().includes(term) ||
        exam.subject.toLowerCase().includes(term) ||
        exam.department.toLowerCase().includes(term)
      );
    }

    this.filteredExams = filtered;
  }

  onSegmentChanged(event: any) {
    this.selectedSegment = event.detail.value;
    this.filterExams();
  }

  onSearchChanged(event: any) {
    this.searchTerm = event.detail.value;
    this.filterExams();
  }

  openAddModal() {
    this.isEditMode = false;
    this.currentExam = this.getEmptyExam();
    this.isModalOpen = true;
  }

  openEditModal(exam: ExamDate) {
    this.isEditMode = true;
    this.currentExam = { ...exam };
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.currentExam = this.getEmptyExam();
  }

  async saveExam() {
    try {
      if (this.isEditMode) {
        // Update existing exam
        await firstValueFrom(this.apiService.updateExamDate(this.currentExam.id!, this.currentExam));
      } else {
        // Create new exam
        await firstValueFrom(this.apiService.createExamDate(this.currentExam));
      }

      this.closeModal();
      await this.loadExamDates();

      // Show success message
      console.log('Exam saved successfully');
    } catch (error) {
      console.error('Error saving exam:', error);
    }
  }

  async deleteExam(exam: ExamDate) {
    try {
      await firstValueFrom(this.apiService.deleteExamDate(exam.id!));
      await this.loadExamDates();
      console.log('Exam deleted successfully');
    } catch (error) {
      console.error('Error deleting exam:', error);
    }
  }

  async doRefresh(event: any) {
    await this.loadExamDates();
    event.target.complete();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'upcoming': return 'primary';
      case 'ongoing': return 'warning';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'medium';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  formatTime(timeString: string): string {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getCurrentDate(): string {
    return new Date().toISOString();
  }

  private getEmptyExam(): ExamDate {
    return {
      examId: '',
      examName: '',
      examDate: new Date().toISOString(),
      session: 'Morning',
      startTime: '09:00',
      endTime: '12:00',
      venue: '',
      department: 'CSE',
      semester: '1',
      subject: '',
      maxFaculty: 10,
      requiredFaculty: 5,
      assignedFaculty: 0,
      status: 'upcoming'
    };
  }

  private getMockExamDates(): ExamDate[] {
    return [
      {
        id: 1,
        examId: 'EX001',
        examName: 'Mid Semester Exam',
        examDate: '2024-02-15',
        session: 'Morning',
        startTime: '09:00',
        endTime: '12:00',
        venue: 'Main Hall',
        department: 'CSE',
        semester: '3',
        subject: 'Data Structures',
        maxFaculty: 10,
        requiredFaculty: 5,
        assignedFaculty: 3,
        status: 'upcoming'
      },
      {
        id: 2,
        examId: 'EX002',
        examName: 'Final Exam',
        examDate: '2024-02-20',
        session: 'Afternoon',
        startTime: '14:00',
        endTime: '17:00',
        venue: 'Block A',
        department: 'ECE',
        semester: '4',
        subject: 'Digital Electronics',
        maxFaculty: 8,
        requiredFaculty: 4,
        assignedFaculty: 4,
        status: 'upcoming'
      }
    ];
  }
}

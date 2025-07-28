import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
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
  IonCheckbox,
  IonRefresher,
  IonRefresherContent,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
  IonTextarea,
  IonRadioGroup,
  IonRadio,
  IonChip
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  calendarOutline,
  timeOutline,
  locationOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  informationCircleOutline,
  warningOutline,
  refreshOutline,
  saveOutline,
  eyeOutline
} from 'ionicons/icons';

interface ExamDate {
  examId: string;
  examName: string;
  subject: string;
  department: string;
  semester: string;
  examDate: string;
  session: string;
  startTime: string;
  endTime: string;
  venue: string;
  maxFaculty: number;
  requiredFaculty: number;
  assignedFaculty: number;
}

interface ExamSelection {
  examId: string;
  dutyType: 'Exam Duty' | 'Reliever Duty' | 'Not Available';
  session: string;
  reason?: string;
  priority?: number;
  selected: boolean;
}

@Component({
  selector: 'app-select-exams',
  templateUrl: './select-exams.page.html',
  styleUrls: ['./select-exams.page.scss'],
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
    IonCheckbox,
    IonRefresher,
    IonRefresherContent,
    IonBadge,
    IonGrid,
    IonRow,
    IonCol,
    IonSpinner,
    IonTextarea,
    IonRadioGroup,
    IonRadio,
    IonChip
  ]
})
export class SelectExamsPage implements OnInit {
  examDates: ExamDate[] = [];
  selections: { [key: string]: ExamSelection } = {};
  savedSelections: any[] = [];
  isLoading = false;
  isSubmitting = false;
  currentPage = 1;
  itemsPerPage = 5;
  totalSelections = 0;
  
  dutyTypes = [
    { value: 'Exam Duty', label: 'Exam Duty', color: 'primary' },
    { value: 'Reliever Duty', label: 'Reliever Duty', color: 'secondary' },
    { value: 'Not Available', label: 'Not Available', color: 'danger' }
  ];

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {
    addIcons({
      calendarOutline,
      timeOutline,
      locationOutline,
      checkmarkCircleOutline,
      closeCircleOutline,
      informationCircleOutline,
      warningOutline,
      refreshOutline,
      saveOutline,
      eyeOutline
    });
  }

  ngOnInit() {
    this.loadExamDates();
    this.loadSavedSelections();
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
    } catch (error) {
      console.error('Error loading exam dates:', error);
      // Fallback to mock data if API fails
      this.examDates = this.getMockExamDates();
    } finally {
      this.isLoading = false;
    }
  }

  async loadSavedSelections() {
    try {
      // Use your actual API endpoint
      const response = await firstValueFrom(this.apiService.getUserSelections());
      this.savedSelections = response || [];
      this.updateSelectionCounts();
    } catch (error) {
      console.error('Error loading saved selections:', error);
      this.savedSelections = [];
      this.updateSelectionCounts();
    }
  }

  onSelectionChange(examId: string, dutyType: string, session: string) {
    const key = `${examId}_${session}`;
    
    if (dutyType === 'Not Available') {
      this.selections[key] = {
        examId,
        dutyType: 'Not Available',
        session,
        reason: '',
        selected: true
      };
    } else {
      this.selections[key] = {
        examId,
        dutyType: dutyType as 'Exam Duty' | 'Reliever Duty',
        session,
        selected: true
      };
    }
    
    this.updateSelectionCounts();
  }

  onDeselection(examId: string, session: string) {
    const key = `${examId}_${session}`;
    delete this.selections[key];
    this.updateSelectionCounts();
  }

  updateSelectionCounts() {
    this.totalSelections = Object.keys(this.selections).length;
  }

  isExamSelected(examId: string, session: string): boolean {
    const key = `${examId}_${session}`;
    return !!this.selections[key];
  }

  getSelectedDutyType(examId: string, session: string): string {
    const key = `${examId}_${session}`;
    return this.selections[key]?.dutyType || '';
  }

  isExamPast(examDate: string): boolean {
    return new Date(examDate) < new Date();
  }

  async submitSelections() {
    if (Object.keys(this.selections).length === 0) {
      console.log('No selections to submit');
      return;
    }

    this.isSubmitting = true;
    try {
      const selectionsArray = Object.values(this.selections);

      // Use your actual API endpoint
      await firstValueFrom(this.apiService.saveExamSelections({ selections: selectionsArray }));

      console.log('Selections submitted successfully:', selectionsArray);

      // Clear selections after successful submission
      this.selections = {};
      this.updateSelectionCounts();
      await this.loadSavedSelections();

    } catch (error) {
      console.error('Error submitting selections:', error);
    } finally {
      this.isSubmitting = false;
    }
  }

  async doRefresh(event: any) {
    await Promise.all([
      this.loadExamDates(),
      this.loadSavedSelections()
    ]);
    event.target.complete();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  formatTime(timeString: string): string {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getDutyTypeColor(dutyType: string): string {
    const type = this.dutyTypes.find(t => t.value === dutyType);
    return type?.color || 'medium';
  }

  get paginatedExams(): ExamDate[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.examDates.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.examDates.length / this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  private getMockExamDates(): ExamDate[] {
    return [
      {
        examId: 'EX001',
        examName: 'Mid Semester Exam',
        subject: 'Data Structures',
        department: 'CSE',
        semester: '3',
        examDate: '2024-02-15',
        session: 'Morning',
        startTime: '09:00',
        endTime: '12:00',
        venue: 'Main Hall',
        maxFaculty: 10,
        requiredFaculty: 5,
        assignedFaculty: 3
      },
      {
        examId: 'EX002',
        examName: 'Final Exam',
        subject: 'Digital Electronics',
        department: 'ECE',
        semester: '4',
        examDate: '2024-02-20',
        session: 'Afternoon',
        startTime: '14:00',
        endTime: '17:00',
        venue: 'Block A',
        maxFaculty: 8,
        requiredFaculty: 4,
        assignedFaculty: 4
      },
      {
        examId: 'EX003',
        examName: 'Unit Test',
        subject: 'Machine Learning',
        department: 'CSE',
        semester: '7',
        examDate: '2024-02-25',
        session: 'Morning',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Lab 1',
        maxFaculty: 6,
        requiredFaculty: 3,
        assignedFaculty: 2
      }
    ];
  }
}

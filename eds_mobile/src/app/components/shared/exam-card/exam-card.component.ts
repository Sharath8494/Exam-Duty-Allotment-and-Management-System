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
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonCheckbox,
  IonRadioGroup,
  IonRadio,
  IonTextarea,
  IonChip
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  calendarOutline,
  timeOutline,
  locationOutline,
  eyeOutline,
  createOutline,
  trashOutline,
  peopleOutline,
  checkmarkCircleOutline,
  informationCircleOutline
} from 'ionicons/icons';

export interface ExamData {
  id?: number;
  examId: string;
  examName: string;
  subject: string;
  department: string;
  semester: number;
  examDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  session: string;
  assignedFaculty: number;
  requiredFaculty: number;
  status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface ExamAction {
  type: 'edit' | 'delete' | 'view' | 'select' | 'assign';
  data: ExamData;
  additionalData?: any;
}

@Component({
  selector: 'app-exam-card',
  templateUrl: './exam-card.component.html',
  styleUrls: ['./exam-card.component.scss'],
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
    IonGrid,
    IonRow,
    IonCol,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonRadioGroup,
    IonRadio,
    IonTextarea,
    IonChip
  ]
})
export class ExamCardComponent {
  @Input() exam!: ExamData;
  @Input() mode: 'admin' | 'faculty' | 'selection' = 'admin';
  @Input() showActions: boolean = true;
  @Input() showSelection: boolean = false;
  @Input() isSelected: boolean = false;
  @Input() selectedDutyType: string = '';
  @Input() loading: boolean = false;
  @Input() animated: boolean = true;

  @Output() actionClicked = new EventEmitter<ExamAction>();
  @Output() selectionChanged = new EventEmitter<{exam: ExamData, selected: boolean, dutyType?: string}>();

  constructor() {
    addIcons({
      calendarOutline,
      timeOutline,
      locationOutline,
      eyeOutline,
      createOutline,
      trashOutline,
      peopleOutline,
      checkmarkCircleOutline,
      informationCircleOutline
    });
  }

  dutyTypes = [
    { value: 'Exam Duty', label: 'Exam Duty', color: 'primary' },
    { value: 'Reliever Duty', label: 'Reliever Duty', color: 'secondary' },
    { value: 'Not Available', label: 'Not Available', color: 'medium' }
  ];

  onActionClick(actionType: 'edit' | 'delete' | 'view' | 'assign') {
    this.actionClicked.emit({
      type: actionType,
      data: this.exam
    });
  }

  onSelectionChange(selected: boolean) {
    this.selectionChanged.emit({
      exam: this.exam,
      selected: selected,
      dutyType: selected ? this.selectedDutyType : undefined
    });
  }

  onDutyTypeChange(dutyType: string) {
    this.selectedDutyType = dutyType;
    this.selectionChanged.emit({
      exam: this.exam,
      selected: true,
      dutyType: dutyType
    });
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
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  isExamPast(): boolean {
    return new Date(this.exam.examDate) < new Date();
  }

  getStatusColor(): string {
    switch (this.exam.status) {
      case 'upcoming': return 'primary';
      case 'ongoing': return 'warning';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'medium';
    }
  }
}

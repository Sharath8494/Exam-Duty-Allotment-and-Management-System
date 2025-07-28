import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonFab,
  IonFabButton,
  IonModal,
  IonInput,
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
  IonSpinner,
  IonAvatar,
  IonChip,
  IonActionSheet
} from '@ionic/angular/standalone';
import { ApiService } from '../../../services/api.service';
import { addIcons } from 'ionicons';
import {
  addOutline,
  createOutline,
  trashOutline,
  personOutline,
  mailOutline,
  callOutline,
  businessOutline,
  schoolOutline,
  searchOutline,
  refreshOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  eyeOutline,
  ellipsisVerticalOutline
} from 'ionicons/icons';

interface Faculty {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employeeId: string;
  joiningDate: string;
  status: 'active' | 'inactive';
  totalDuties?: number;
  completedDuties?: number;
  createdAt?: string;
  updatedAt?: string;
}

@Component({
  selector: 'app-manage-faculty',
  templateUrl: './manage-faculty.page.html',
  styleUrls: ['./manage-faculty.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonFab,
    IonFabButton,
    IonModal,
    IonInput,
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
    IonSpinner,
    IonAvatar,
    IonChip,
    IonActionSheet
  ]
})
export class ManageFacultyPage implements OnInit {
  faculty: Faculty[] = [];
  filteredFaculty: Faculty[] = [];
  selectedSegment = 'all';
  searchTerm = '';
  isModalOpen = false;
  isEditMode = false;
  currentFaculty: Faculty = this.getEmptyFaculty();
  isLoading = false;
  isActionSheetOpen = false;
  selectedFaculty: Faculty | null = null;
  
  departments = ['CSE', 'ECE', 'ME', 'CE', 'EEE', 'IT', 'MBA', 'MCA'];
  designations = ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'];

  actionSheetButtons = [
    {
      text: 'View Details',
      icon: 'eye-outline',
      handler: () => {
        this.viewFacultyDetails();
      }
    },
    {
      text: 'Edit',
      icon: 'create-outline',
      handler: () => {
        this.openEditModal(this.selectedFaculty!);
      }
    },
    {
      text: 'Delete',
      icon: 'trash-outline',
      role: 'destructive',
      handler: () => {
        this.deleteFaculty(this.selectedFaculty!);
      }
    },
    {
      text: 'Cancel',
      icon: 'close-outline',
      role: 'cancel'
    }
  ];

  constructor(private apiService: ApiService) {
    addIcons({
      addOutline,
      createOutline,
      trashOutline,
      personOutline,
      mailOutline,
      callOutline,
      businessOutline,
      schoolOutline,
      searchOutline,
      refreshOutline,
      checkmarkCircleOutline,
      closeCircleOutline,
      eyeOutline,
      ellipsisVerticalOutline
    });
  }

  ngOnInit() {
    this.loadFaculty();
  }

  async loadFaculty() {
    this.isLoading = true;
    try {
      // Use your actual API endpoint
      const response = await firstValueFrom(this.apiService.getUsers());
      this.faculty = response || [];

      // If no data from API, use mock data for development
      if (this.faculty.length === 0) {
        this.faculty = this.getMockFaculty();
      }

      this.filterFaculty();
    } catch (error) {
      console.error('Error loading faculty:', error);
      // Fallback to mock data if API fails
      this.faculty = this.getMockFaculty();
      this.filterFaculty();
    } finally {
      this.isLoading = false;
    }
  }

  filterFaculty() {
    let filtered = [...this.faculty];

    // Filter by segment
    if (this.selectedSegment !== 'all') {
      filtered = filtered.filter(f => f.status === this.selectedSegment);
    }

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(f =>
        f.name.toLowerCase().includes(term) ||
        f.email.toLowerCase().includes(term) ||
        f.department.toLowerCase().includes(term) ||
        f.employeeId.toLowerCase().includes(term)
      );
    }

    this.filteredFaculty = filtered;
  }

  onSegmentChanged(event: any) {
    this.selectedSegment = event.detail.value;
    this.filterFaculty();
  }

  onSearchChanged(event: any) {
    this.searchTerm = event.detail.value;
    this.filterFaculty();
  }

  openAddModal() {
    this.isEditMode = false;
    this.currentFaculty = this.getEmptyFaculty();
    this.isModalOpen = true;
  }

  openEditModal(faculty: Faculty) {
    this.isEditMode = true;
    this.currentFaculty = { ...faculty };
    this.isModalOpen = true;
    this.isActionSheetOpen = false;
  }

  closeModal() {
    this.isModalOpen = false;
    this.currentFaculty = this.getEmptyFaculty();
  }

  async saveFaculty() {
    try {
      if (this.isEditMode) {
        // Update existing faculty
        await firstValueFrom(this.apiService.updateUser(this.currentFaculty.id!, this.currentFaculty));
      } else {
        // Create new faculty
        await firstValueFrom(this.apiService.createUser(this.currentFaculty));
      }

      this.closeModal();
      await this.loadFaculty();

      console.log('Faculty saved successfully');
    } catch (error) {
      console.error('Error saving faculty:', error);
    }
  }

  async deleteFaculty(faculty: Faculty) {
    try {
      await firstValueFrom(this.apiService.deleteUser(faculty.id!));
      await this.loadFaculty();
      console.log('Faculty deleted successfully');
    } catch (error) {
      console.error('Error deleting faculty:', error);
    }
    this.isActionSheetOpen = false;
  }

  openActionSheet(faculty: Faculty) {
    this.selectedFaculty = faculty;
    this.isActionSheetOpen = true;
  }

  viewFacultyDetails() {
    // Implement faculty details view
    console.log('View details for:', this.selectedFaculty);
    this.isActionSheetOpen = false;
  }

  async doRefresh(event: any) {
    await this.loadFaculty();
    event.target.complete();
  }

  getStatusColor(status: string): string {
    return status === 'active' ? 'success' : 'medium';
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  private getEmptyFaculty(): Faculty {
    return {
      name: '',
      email: '',
      phone: '',
      department: 'CSE',
      designation: 'Assistant Professor',
      employeeId: '',
      joiningDate: new Date().toISOString().split('T')[0],
      status: 'active'
    };
  }

  private getMockFaculty(): Faculty[] {
    return [
      {
        id: 1,
        name: 'Dr. John Smith',
        email: 'john.smith@university.edu',
        phone: '+1234567890',
        department: 'CSE',
        designation: 'Professor',
        employeeId: 'EMP001',
        joiningDate: '2020-01-15',
        status: 'active',
        totalDuties: 15,
        completedDuties: 12
      },
      {
        id: 2,
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@university.edu',
        phone: '+1234567891',
        department: 'ECE',
        designation: 'Associate Professor',
        employeeId: 'EMP002',
        joiningDate: '2019-08-20',
        status: 'active',
        totalDuties: 12,
        completedDuties: 10
      },
      {
        id: 3,
        name: 'Prof. Michael Brown',
        email: 'michael.brown@university.edu',
        phone: '+1234567892',
        department: 'ME',
        designation: 'Assistant Professor',
        employeeId: 'EMP003',
        joiningDate: '2021-03-10',
        status: 'inactive',
        totalDuties: 8,
        completedDuties: 5
      }
    ];
  }
}

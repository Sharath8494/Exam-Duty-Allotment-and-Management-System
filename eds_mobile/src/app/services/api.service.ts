import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/api/v1';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    });
  }

  // User Management
  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`, { headers: this.getHeaders() });
  }

  createUser(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/users`, userData, { headers: this.getHeaders() });
  }

  updateUser(userId: number, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${userId}`, userData, { headers: this.getHeaders() });
  }

  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${userId}`, { headers: this.getHeaders() });
  }

  // Exam Management - Using your actual endpoints
  getExams(): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/exams-with-dates`, { headers: this.getHeaders() });
  }

  createExam(examData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/exams`, examData, { headers: this.getHeaders() });
  }

  getExamById(examId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/exams/${examId}`, { headers: this.getHeaders() });
  }

  updateExam(examId: number, examData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/exam/exams/${examId}`, examData, { headers: this.getHeaders() });
  }

  deleteExam(examId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/exam/exams/${examId}`, { headers: this.getHeaders() });
  }

  // For backward compatibility with manage-exams page
  getExamDates(): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/exams-with-dates`, { headers: this.getHeaders() });
  }

  createExamDate(examData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/exams`, examData, { headers: this.getHeaders() });
  }

  updateExamDate(examId: number, examData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/exam/exams/${examId}`, examData, { headers: this.getHeaders() });
  }

  deleteExamDate(examId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/exam/exams/${examId}`, { headers: this.getHeaders() });
  }

  getCompletedExams(): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/exams/completed`, { headers: this.getHeaders() });
  }

  // Faculty Selections - Using your actual endpoints
  getUserSelections(): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/user-selections`, { headers: this.getHeaders() });
  }

  getUserSelectionsByUserId(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/saved-selections/${userId}`, { headers: this.getHeaders() });
  }

  getUserSelectionsByExamId(examId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/user-selections-by-exam/${examId}`, { headers: this.getHeaders() });
  }

  displaySelectionsByUser(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/user-selections/${userId}`, { headers: this.getHeaders() });
  }

  saveExamSelections(selectionData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/save-selections`, selectionData, { headers: this.getHeaders() });
  }

  // For backward compatibility
  submitExamSelection(selectionData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/save-selections`, selectionData, { headers: this.getHeaders() });
  }

  submitExamSelections(selectionsArray: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/save-selections`, { selections: selectionsArray }, { headers: this.getHeaders() });
  }

  // Manual Assignment - Using your actual endpoints
  getEligibleUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/eligible-users`, { headers: this.getHeaders() });
  }

  assignDutyManually(assignmentData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/manual-assign`, assignmentData, { headers: this.getHeaders() });
  }

  sendExamSelectionReminders(examId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/send-exam-selection-reminders`, { exam_id: examId }, { headers: this.getHeaders() });
  }

  // For backward compatibility
  assignDuty(assignmentData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/exam/manual-assign`, assignmentData, { headers: this.getHeaders() });
  }

  // Analytics - Basic stats (using existing endpoints)
  getAnalyticsOverview(): Observable<any> {
    // Use existing endpoints to build analytics
    return this.http.get(`${this.apiUrl}/exam/exams-with-dates`, { headers: this.getHeaders() });
  }

  getAnalyticsTrends(days: number = 90): Observable<any> {
    return this.http.get(`${this.apiUrl}/analytics/trends`, {
      params: { days: days.toString() },
      headers: this.getHeaders()
    });
  }

  getAnalyticsFacultyWorkload(days: number = 30): Observable<any> {
    return this.http.get(`${this.apiUrl}/analytics/faculty-workload`, {
      params: { days: days.toString() },
      headers: this.getHeaders()
    });
  }

  getAnalyticsExamStats(days: number = 30): Observable<any> {
    return this.http.get(`${this.apiUrl}/analytics/exam-stats`, {
      params: { days: days.toString() },
      headers: this.getHeaders()
    });
  }

  // Reports
  getDutyDetails(examId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/exam/user-selections-by-exam/${examId}`, { headers: this.getHeaders() });
  }
}

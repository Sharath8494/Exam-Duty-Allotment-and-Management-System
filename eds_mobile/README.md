# EDS Mobile - Examination Duty System Mobile App

A complete mobile application for the Examination Duty System built with Ionic Angular, providing both admin and faculty interfaces.

## Features

### 🔐 Authentication
- Secure login with role-based access
- Forgot password functionality
- JWT token-based authentication

### 👨‍💼 Admin Dashboard
- **Analytics Overview**: System statistics and insights
- **Faculty Management**: Add, edit, and manage faculty members
- **Exam Management**: Create and schedule exam dates
- **Manual Assignment**: Assign duties manually to faculty
- **Reports Generation**: Generate duty reports
- **Department Statistics**: View department-wise analytics

### 👨‍🏫 Faculty Dashboard
- **Personal Dashboard**: View duty statistics and upcoming assignments
- **Exam Selection**: Select preferred exam dates and duty types
- **Duty History**: View past and upcoming exam duties
- **Profile Management**: Update personal information

### 📱 Mobile-First Features
- Responsive design for all screen sizes
- Pull-to-refresh functionality
- Offline-ready architecture
- Native mobile UI components
- Touch-friendly interface

## Technology Stack

- **Framework**: Ionic 8 + Angular 19
- **UI Components**: Ionic Components
- **HTTP Client**: Angular HTTP Client
- **State Management**: RxJS Observables
- **Authentication**: JWT Tokens
- **Styling**: SCSS with custom themes

## Installation

1. **Prerequisites**
   ```bash
   npm install -g @ionic/cli
   ```

2. **Install Dependencies**
   ```bash
   cd eds_mobile
   npm install
   ```

3. **Development Server**
   ```bash
   ionic serve
   ```

4. **Build for Production**
   ```bash
   ionic build --prod
   ```

## Configuration

### Backend API Configuration
Update the API URL in the service files:
- `src/app/services/auth.service.ts`
- `src/app/services/api.service.ts`

```typescript
private apiUrl = 'http://your-backend-url:3000/api/v1';
```

### Environment Setup
The app is configured to work with the existing backend server. Make sure your backend is running on `http://localhost:3000`.

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── login/                 # Login page
│   │   ├── admin-dashboard/       # Admin dashboard
│   │   └── faculty-dashboard/     # Faculty dashboard
│   ├── services/
│   │   ├── auth.service.ts        # Authentication service
│   │   └── api.service.ts         # API communication service
│   ├── app.component.*            # Root component
│   ├── app.routes.ts              # Route configuration
│   └── main.ts                    # App bootstrap
├── assets/                        # Static assets
├── theme/                         # Global styles and themes
└── index.html                     # Main HTML file
```

## User Roles & Access

### Admin Users
- Full system access
- Analytics dashboard
- Faculty management
- Exam scheduling
- Manual duty assignment
- Report generation

### Faculty Users
- Personal dashboard
- Exam date selection
- Duty history viewing
- Profile management

## API Integration

The mobile app integrates with the existing backend API endpoints:

### Authentication
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/forgot-password`
- `POST /api/v1/auth/reset-password`

### Analytics (Admin)
- `GET /api/v1/analytics/overview`
- `GET /api/v1/analytics/departments`
- `GET /api/v1/analytics/faculty-workload`
- `GET /api/v1/analytics/exam-stats`

### Exam Management
- `GET /api/v1/exam/exams`
- `GET /api/v1/exam/exam-dates`
- `POST /api/v1/exam/submit-selection`

### User Management
- `GET /api/v1/users`
- `POST /api/v1/users`
- `PUT /api/v1/users/:id`

## Development

### Running in Development
```bash
ionic serve
```

### Building for Mobile
```bash
# Add platforms
ionic capacitor add ios
ionic capacitor add android

# Build and sync
ionic capacitor build ios
ionic capacitor build android

# Open in native IDE
ionic capacitor open ios
ionic capacitor open android
```

### Testing
```bash
npm run test
```

## Deployment

### Web Deployment
```bash
ionic build --prod
# Deploy the www/ folder to your web server
```

### Mobile App Store Deployment
1. Build for the target platform
2. Open in native IDE (Xcode/Android Studio)
3. Configure app signing and metadata
4. Build and submit to app stores

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Examination Duty System and follows the same licensing terms.

## Support

For support and questions, please refer to the main EDS project documentation or contact the development team.

# Easily - Job Portal Platform

A comprehensive web application that connects job seekers with recruiters, providing a platform for posting jobs, browsing opportunities, and managing applications.

## 🚀 Features

### For Recruiters
- **User Registration & Authentication**: Secure account creation and login system
- **Job Management**: Post, update, and delete job listings
- **Applicant Tracking**: View and manage job applications
- **Company Profiles**: Manage company information and job postings

### For Job Seekers
- **Job Search**: Browse available job opportunities
- **Job Applications**: Apply to jobs with resume upload
- **Job Details**: View comprehensive job information including requirements and company details

### General Features
- **Responsive Design**: Mobile-friendly interface
- **Session Management**: Secure user sessions with authentication
- **File Upload**: Resume upload functionality for job applications
- **Data Validation**: Input validation for forms and user data

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: EJS templating engine, HTML5, CSS3, JavaScript
- **File Upload**: Multer for handling resume uploads
- **Session Management**: Express-session with cookie support
- **Validation**: Express-validator for input validation
- **Middleware**: Custom authentication and validation middleware

## 📋 Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/easily.git
   cd easily
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file and update the following variables:
   ```
   PORT=3400
   SESSION_SECRET=your-super-secret-session-key-here
   NODE_ENV=development
   ```

4. **Create upload directory**
   ```bash
   mkdir -p public/resume
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will be available at `http://localhost:3400`

## 📁 Project Structure

```
Easily/
├── src/
│   ├── controllers/          # Route controllers
│   │   ├── applicant.controller.js
│   │   ├── jobs.controller.js
│   │   └── user.controller.js
│   ├── middleware/           # Custom middleware
│   │   ├── applicantValidation.middleware.js
│   │   ├── auth.middleware.js
│   │   ├── cookies.middleware.js
│   │   ├── file-upload.middleware.js
│   │   ├── jobValidation.middleware.js
│   │   └── recruiterValidation.middleware.js
│   ├── models/               # Data models
│   │   ├── applicant.model.js
│   │   ├── job.model.js
│   │   └── user.model.js
│   └── views/                # EJS templates
│       ├── 404.ejs
│       ├── applicants.ejs
│       ├── jobs.ejs
│       ├── landing.ejs
│       ├── layout.ejs
│       ├── login.ejs
│       ├── post-job-details.ejs
│       ├── update-job-detail.ejs
│       └── view-job-details.ejs
├── public/                   # Static assets
│   ├── images/
│   ├── resume/              # Upload directory for resumes
│   ├── 404.css
│   ├── main.css
│   └── main.js
├── index.js                 # Application entry point
└── package.json
```

## 🔐 Authentication & Security

- Session-based authentication
- Password validation with minimum length requirements
- Secure file upload handling
- Environment variable configuration for sensitive data
- Input validation and sanitization

## 📝 API Endpoints

### Authentication Routes
- `GET /` - Landing page
- `POST /register` - User registration
- `GET /login` - Login page
- `POST /login` - User login
- `GET /logout` - User logout

### Job Routes
- `GET /jobs` - List all jobs
- `GET /jobs/:id` - View job details
- `GET /postjob` - Post new job form (authenticated)
- `POST /jobs` - Create new job
- `GET /jobs/:id/update` - Update job form
- `PUT /jobs/:id` - Update job
- `POST /jobs/:id` - Delete job

### Applicant Routes
- `GET /job/:id/applicants` - View job applicants (authenticated)
- `POST /job/:id/applicants` - Apply to job

## 🗄️ Data Models

### User Model
- ID, Name, Email, Password
- Registration and authentication methods

### Job Model
- Job details including category, designation, location, company
- Salary range, application deadline, required skills
- Applicant tracking

### Applicant Model
- Personal information and contact details
- Resume file path and job application tracking

## 🔒 Security Features

- Session secret stored in environment variables
- File upload restrictions and validation
- Authentication middleware for protected routes
- Input validation for all forms
- Secure cookie configuration

## 🚦 Validation

- **User Registration**: Name, email format, password length
- **Job Posting**: Required fields validation
- **Job Application**: Contact information and file upload validation

## 📱 Responsive Design

The application is built with responsive design principles, ensuring compatibility across:
- Desktop computers
- Tablets
- Mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🐛 Known Issues

- Data is stored in memory (consider implementing database storage for production)
- File upload size limits should be configured based on requirements
- Email functionality for notifications could be enhanced

## 🔮 Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- Advanced search and filtering
- Email notifications for job applications
- User profile management
- Job recommendation system
- Admin dashboard for system management
- API endpoints for mobile app integration

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy Job Hunting! 🎯**
# Arka UI

A modern React.js application for the Arka platform, featuring a comprehensive authentication system and dashboard interface.

## 🚀 Features

- **Modern Authentication**: Complete sign up/sign in flow with JWT tokens
- **Responsive Design**: Built with Tailwind CSS for mobile-first design
- **TypeScript**: Full TypeScript support for better development experience
- **Protected Routes**: Authentication-based routing with automatic redirects
- **Dashboard Interface**: User-friendly dashboard with navigation and statistics
- **API Integration**: Seamless integration with Arka Core backend services
- **Docker Support**: Containerized deployment with nginx

## 🏗️ Architecture

The project follows a modern React architecture with:

- **Context API**: For global state management (authentication)
- **React Router**: For client-side routing
- **Axios**: For HTTP requests with interceptors
- **Tailwind CSS**: For utility-first styling
- **Heroicons**: For consistent iconography

## 📁 Project Structure

```
arka-ui/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   └── dashboard/
│   │       └── Dashboard.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── services/
│   │   └── api.ts
│   ├── config/
│   │   └── api.ts
│   ├── App.tsx
│   └── index.tsx
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── package.json
```

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: Heroicons
- **Build Tool**: Create React App
- **Container**: Docker + Nginx

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Docker (optional, for containerized development)

### Local Development

1. **Clone the repository**
   ```bash
   cd arka-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Docker Development

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:8080`
   - Database: `localhost:5432`

## 🔧 Configuration

### Environment Variables

The application automatically detects the environment based on the hostname:

- **Development**: `http://localhost:8080`
- **Staging**: `http://arka-alb-staging.us-east-1.elb.amazonaws.com`
- **Production**: `http://arka-alb-1394942360.us-east-1.elb.amazonaws.com`

### API Configuration

Update the API endpoints in `src/config/api.ts` to match your backend configuration.

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Docker Production Build

```bash
docker build -t arka-ui:latest .
docker run -p 80:80 arka-ui:latest
```

### AWS ECS Deployment

The project is designed to work with your existing Terraform infrastructure:

1. **Build and push to ECR**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <your-ecr-repo>
   docker build -t arka-ui .
   docker tag arka-ui:latest <your-ecr-repo>:latest
   docker push <your-ecr-repo>:latest
   ```

2. **Deploy via Terraform**
   Update your ECS task definition to use the new image.

## 🔐 Authentication Flow

### Sign Up Process
1. User fills registration form
2. Frontend validates input (email, password, phone, name)
3. Backend creates user account
4. Success message and redirect to login

### Sign In Process
1. User enters credentials
2. Backend authenticates and returns JWT token
3. Token stored in localStorage
4. User redirected to dashboard

### Protected Routes
- All dashboard routes require authentication
- Unauthenticated users redirected to login
- JWT tokens automatically refreshed

## 🎨 UI Components

### Design System
- **Colors**: Custom Arka color palette
- **Typography**: Inter font family
- **Components**: Reusable button, input, and card components
- **Responsive**: Mobile-first design approach

### Key Components
- **Login/Register Forms**: Comprehensive validation and error handling
- **Dashboard**: Interactive grid layout with statistics
- **Navigation**: Clean header with user information
- **Loading States**: Spinner animations and skeleton screens

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user

### User Endpoints
- `GET /api/v1/customers/profileInfo` - Get user profile
- `PUT /api/v1/customers/update` - Update user profile

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Automatic authentication checks
- **Input Validation**: Client and server-side validation
- **HTTPS**: Secure communication in production
- **Security Headers**: XSS protection and content security

## 🚀 Performance

- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **Optimized Builds**: Production-optimized bundles
- **Caching**: Static asset caching with nginx
- **Gzip Compression**: Reduced payload sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is part of the Arka platform and follows the same licensing terms.

## 🆘 Support

For support and questions:
- Check the documentation
- Review existing issues
- Contact the development team

## 🔄 Updates

Stay updated with the latest changes:
- Monitor the repository for updates
- Check release notes
- Follow the development roadmap

---

**Built with ❤️ by the Arka Development Team**

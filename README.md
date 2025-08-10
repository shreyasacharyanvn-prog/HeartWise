# 💜 HeartWise - Relationship Guidance Application

A beautiful, modern web application designed to help users navigate relationships with wisdom and care through personalized assessments and guidance.

## ✨ Features

### 🔐 User Authentication
- **Secure Login/Registration**: Beautiful forms with password validation
- **User Profiles**: Store personal information and assessment history
- **Session Management**: Automatic login state management

### 🧠 Smart Assessments
- **Relationship Guidance**: Comprehensive relationship situation analysis
- **Crush Assessment**: Navigate new romantic feelings
- **Breakup Recovery**: Healing and growth support
- **Confidence Building**: Self-improvement guidance
- **Friendship Support**: Platonic relationship help
- **Addiction Assessment**: Substance and behavioral health support

### 📊 Personalized Dashboard
- **Progress Tracking**: View assessment history and statistics
- **Goal Setting**: Track personal development objectives
- **Mood Monitoring**: Emotional state tracking over time
- **Quick Actions**: Easy access to all features

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on all devices
- **Beautiful Animations**: Smooth transitions and floating elements
- **Gradient Themes**: Consistent HeartWise brand colors
- **Interactive Elements**: Hover effects and smooth interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd PROJECT
   ```

2. **Install backend dependencies**
   ```bash
   cd newwww
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3001`

4. **Start the frontend server** (in a new terminal)
   ```bash
   cd ..
   node server.js
   ```
   The frontend will run on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000` to access HeartWise

## 🏗️ Architecture

### Frontend
- **HTML5**: Semantic markup with modern CSS
- **Vanilla JavaScript**: No framework dependencies
- **Responsive CSS**: Mobile-first design approach
- **Local Storage**: Client-side data persistence

### Backend
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **SQLite**: Lightweight database for user data
- **bcrypt**: Secure password hashing
- **CORS**: Cross-origin resource sharing support

### Database Schema
```sql
-- Users table
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password_hash TEXT
);

-- Assessments table
CREATE TABLE assessments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  summary TEXT,
  data TEXT,
  created_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
```

## 📱 Pages & Features

### 1. **Login Page** (`login.html`)
- Beautiful gradient background with floating hearts
- Form validation and error handling
- Backend integration with localStorage fallback
- Smooth animations and transitions

### 2. **Registration Page** (`register.html`)
- Comprehensive user registration form
- Real-time password strength validation
- First name, last name, email, and username fields
- Beautiful form design with validation feedback

### 3. **Dashboard** (`dashboard.html`)
- Welcome section with personalized greetings
- Statistics cards showing progress metrics
- Quick action buttons for easy navigation
- Recent assessments list with intensity badges
- Responsive grid layout for all screen sizes

### 4. **Main Application** (`proje.html`)
- Comprehensive assessment system
- Multiple assessment types and scenarios
- Personalized guidance generation
- Progress saving and retrieval
- Beautiful results presentation

## 🎯 Assessment Types

### Relationship Assessment
- **Mood Analysis**: Current emotional state evaluation
- **Situation Description**: Detailed relationship context
- **Intensity Rating**: Scale of 1-10 for emotional intensity
- **Goal Setting**: Personal development objectives
- **Personalized Guidance**: Tailored advice based on responses

### Crush Assessment
- **Feelings Analysis**: Understanding romantic attraction
- **Situation Context**: Current relationship dynamics
- **Personal Goals**: What you want from the situation
- **Actionable Advice**: Next steps and considerations

### Breakup Recovery
- **Emotional State**: Current feelings and healing progress
- **Breakup Context**: Understanding what happened
- **Recovery Goals**: Personal healing objectives
- **Healing Guidance**: Supportive advice for moving forward

### Confidence Building
- **Self-Assessment**: Current confidence levels
- **Challenge Areas**: Areas for improvement
- **Personal Goals**: Confidence-building objectives
- **Growth Strategies**: Practical steps for improvement

### Friendship Support
- **Friendship Dynamics**: Current relationship status
- **Challenges**: Issues or concerns
- **Support Needs**: What kind of help you're seeking
- **Friendship Guidance**: Advice for healthy relationships

## 🔧 Configuration

### Environment Variables
```bash
# Backend configuration
PORT=3001
DB_PATH=./heartwise.db

# Frontend configuration
FRONTEND_PORT=3000
BACKEND_URL=http://localhost:3001
```

### Customization
- **Colors**: Modify CSS variables in the style sections
- **Animations**: Adjust timing and effects in CSS keyframes
- **Content**: Update assessment questions and guidance text
- **Features**: Add new assessment types or dashboard widgets

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full-featured experience with all animations
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly interface with mobile-specific layouts
- **All browsers**: Modern CSS with fallbacks for older browsers

## 🚀 Deployment

### Local Development
```bash
# Development mode
npm run dev

# Production build
npm run build
```

### Production Deployment
1. Build the frontend assets
2. Set up a production Node.js server
3. Configure environment variables
4. Set up a production database
5. Deploy to your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern web design principles
- **Icons**: Emoji and Unicode symbols
- **Colors**: HeartWise brand color palette
- **Typography**: Segoe UI font family

## 📞 Support

For support or questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Made with 💜 by the HeartWise team**

*Navigate relationships with wisdom & care*

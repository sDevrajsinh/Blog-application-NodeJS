# 📝 Blog Application - Full Stack Project

A modern, production-ready blog application built with **Node.js**, **Express**, **MongoDB**, **EJS**, and **JWT Authentication**.

## ✨ Features

### Authentication & Authorization
- ✅ User Registration with password hashing (bcrypt)
- ✅ User Login with JWT token generation
- ✅ HTTP-only cookie-based authentication
- ✅ Role-based access control (Admin & User)
- ✅ Protected routes with middleware
- ✅ Secure logout functionality

### Article Management
- ✅ Create, Read, Update, Delete (CRUD) articles
- ✅ Rich article metadata (title, content, tags, status)
- ✅ Auto-generated excerpts
- ✅ Draft and Published status
- ✅ View counter for articles
- ✅ Author information with population
- ✅ User can manage their own articles
- ✅ Admin can manage all articles

### Comment System
- ✅ Add comments to articles
- ✅ Delete comments (author or admin)
- ✅ Comment author information
- ✅ Timestamp for comments
- ✅ Nested population (article → comments → author)

### Multi-User Support
- ✅ Each user can create multiple articles
- ✅ Article references stored in User model
- ✅ Mongoose populate() for relationships
- ✅ User profile with role badges

### Modern UI/UX
- ✅ Dark theme with glassmorphism effects
- ✅ Gradient backgrounds and animations
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Custom scrollbar styling
- ✅ Smooth transitions and hover effects
- ✅ Alert messages for user feedback
- ✅ Empty states with helpful prompts
- ✅ Loading states and form validation

## 📁 Project Structure

```
Exam/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   ├── authController.js    # Authentication logic (register, login, logout)
│   ├── articleController.js # Article CRUD operations
│   └── commentController.js # Comment operations
├── middleware/
│   └── auth.js              # JWT verification & role-based authorization
├── models/
│   ├── User.js              # User schema with password hashing
│   ├── Article.js           # Article schema with references
│   └── Comment.js           # Comment schema
├── public/
│   └── css/
│       └── style.css        # Modern, responsive CSS styles
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   ├── articleRoutes.js     # Article routes
│   └── commentRoutes.js     # Comment routes
├── views/
│   ├── articles/
│   │   ├── articleList.ejs  # All articles page
│   │   ├── myArticles.ejs   # User's articles page
│   │   ├── articleForm.ejs  # Create/Edit article form
│   │   └── articleItem.ejs  # Single article detail page
│   ├── auth/
│   │   ├── login.ejs        # Login page
│   │   └── register.ejs     # Registration page
│   ├── partials/
│   │   └── navbar.ejs       # Reusable navigation bar
│   ├── 404.ejs              # 404 error page
│   └── error.ejs            # Generic error page
├── .env                     # Environment variables
├── .gitignore               # Git ignore file
├── package.json             # Dependencies and scripts
├── server.js                # Main application entry point
└── README.md                # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Edit the `.env` file and update the following:

```env
# Replace <db_username> and <db_password> with your MongoDB credentials
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@cluster0.deawwd9.mongodb.net/blogApp?retryWrites=true&w=majority&appName=Cluster0

# Change this to a strong, random secret key in production
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server port
PORT=3000

# Environment
NODE_ENV=development
```

### Step 3: Start the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The application will be available at: `http://localhost:3000`

## 🔐 JWT Authentication & Cookies Explained

### How It Works

1. **User Registration**
   - User submits registration form
   - Password is hashed using bcrypt (10 salt rounds)
   - User document is saved to MongoDB
   - User is redirected to login page

2. **User Login**
   - User submits email and password
   - System finds user by email
   - Password is compared with hashed password using bcrypt
   - If valid, JWT token is generated with payload: `{ userId, role }`
   - Token is signed with `JWT_SECRET` and expires in 7 days
   - Token is stored in HTTP-only cookie (prevents XSS attacks)
   - Cookie settings:
     - `httpOnly: true` - Not accessible via JavaScript
     - `secure: true` (in production) - Only sent over HTTPS
     - `sameSite: 'strict'` - CSRF protection
     - `maxAge: 7 days` - Cookie expiration

3. **Protected Routes**
   - Middleware reads token from cookie
   - Token is verified using `JWT_SECRET`
   - User ID is extracted from token payload
   - User is fetched from database and attached to `req.user`
   - Request proceeds to route handler

4. **Role-Based Access**
   - JWT payload includes user role (admin or user)
   - `authorize()` middleware checks if user has required role
   - Admin can manage all articles and comments
   - Users can only manage their own content

5. **Logout**
   - Cookie is cleared from browser
   - User is redirected to login page

### Security Features
- ✅ Passwords never stored in plain text
- ✅ JWT tokens are signed and verified
- ✅ HTTP-only cookies prevent XSS attacks
- ✅ SameSite cookies prevent CSRF attacks
- ✅ Secure cookies in production (HTTPS only)
- ✅ Token expiration (7 days)
- ✅ Role-based authorization

## 📊 Database Models

### User Model
```javascript
{
  username: String (unique, 3-30 chars),
  email: String (unique, validated),
  password: String (hashed with bcrypt),
  role: String (enum: 'user', 'admin'),
  articles: [ObjectId] (references to Article),
  createdAt: Date,
  updatedAt: Date
}
```

### Article Model
```javascript
{
  title: String (5-200 chars),
  content: String (min 20 chars),
  excerpt: String (auto-generated),
  author: ObjectId (reference to User),
  comments: [ObjectId] (references to Comment),
  tags: [String],
  status: String (enum: 'draft', 'published'),
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  content: String (1-1000 chars),
  author: ObjectId (reference to User),
  article: ObjectId (reference to Article),
  createdAt: Date,
  updatedAt: Date
}
```

## 🛣️ API Routes

### Authentication Routes
- `GET /auth/register` - Show registration form
- `POST /auth/register` - Create new user account
- `GET /auth/login` - Show login form
- `POST /auth/login` - Authenticate user and issue JWT
- `GET /auth/logout` - Clear JWT cookie and logout

### Article Routes
- `GET /articles` - View all published articles (public)
- `GET /articles/:id` - View single article with comments (public)
- `GET /articles/my` - View user's own articles (protected)
- `GET /articles/create` - Show create article form (protected)
- `POST /articles/create` - Create new article (protected)
- `GET /articles/:id/edit` - Show edit article form (protected)
- `POST /articles/:id/edit` - Update article (protected)
- `POST /articles/:id/delete` - Delete article (protected)

### Comment Routes
- `POST /articles/:id/comments` - Add comment to article (protected)
- `POST /comments/:id/delete` - Delete comment (protected)

## 🎨 Design Features

### Color Palette
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Accent: `#ec4899` (Pink)
- Success: `#10b981` (Green)
- Error: `#ef4444` (Red)
- Background: Dark gradient (`#0f172a` to `#1e293b`)

### UI Components
- Glassmorphism cards with backdrop blur
- Gradient buttons with hover animations
- Custom scrollbar styling
- Responsive navbar with mobile toggle
- Alert messages with icons
- Role badges for admin users
- Tag system with hover effects
- Empty states with helpful prompts

### Responsive Breakpoints
- Desktop: > 768px
- Tablet: 481px - 768px
- Mobile: ≤ 480px

## 🔧 Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cookie-parser** - Parse HTTP cookies
- **body-parser** - Parse request bodies
- **dotenv** - Environment variable management

### Frontend
- **EJS** - Embedded JavaScript templating
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables
- **Vanilla JavaScript** - Client-side interactivity

## 📝 Usage Guide

### Creating an Account
1. Navigate to `/auth/register`
2. Fill in username, email, and password
3. Click "Create Account"
4. You'll be redirected to login page

### Writing an Article
1. Login to your account
2. Click "Create Article" in navbar
3. Fill in title, content, tags, and status
4. Click "Publish Article"
5. Article appears in "All Articles" and "My Articles"

### Managing Articles
- **View**: Click article title to see full content
- **Edit**: Click "Edit" button (only your articles)
- **Delete**: Click "Delete" button with confirmation
- **Draft**: Set status to "draft" to hide from public

### Commenting
1. Login to your account
2. View any article
3. Scroll to comments section
4. Write your comment and click "Post Comment"
5. Delete your own comments if needed

### Admin Features
- Admin users can edit/delete ANY article
- Admin users can delete ANY comment
- Admin badge displayed next to username

## 🔒 Security Best Practices

1. **Never commit `.env` file** - Contains sensitive credentials
2. **Change JWT_SECRET** - Use a strong, random secret in production
3. **Use HTTPS in production** - Enable secure cookies
4. **Update dependencies** - Run `npm audit` regularly
5. **Validate user input** - Both client and server-side
6. **Rate limiting** - Consider adding rate limiting middleware
7. **Sanitize data** - Prevent XSS and injection attacks

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check your MongoDB URI in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username and password are correct

### JWT Token Invalid
- Check `JWT_SECRET` is set in `.env`
- Clear browser cookies and login again
- Ensure token hasn't expired (7 days)

### Port Already in Use
- Change `PORT` in `.env` to a different number
- Kill process using the port: `npx kill-port 3000`

## 📈 Future Enhancements

- [ ] Password reset functionality
- [ ] Email verification
- [ ] Rich text editor for articles
- [ ] Image upload for articles
- [ ] Like/Dislike system
- [ ] Search and filter articles
- [ ] Pagination for articles
- [ ] User profiles with bio
- [ ] Follow/Unfollow users
- [ ] Notifications system
- [ ] Social media sharing
- [ ] Article categories
- [ ] Comment replies (nested comments)

## 👨‍💻 Development

### Running Tests
```bash
npm test
```

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email your-email@example.com or open an issue in the repository.

---

**Built with ❤️ using Node.js, Express, MongoDB & JWT**

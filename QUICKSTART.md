# 🚀 Quick Start Guide

## Step-by-Step Setup

### 1. Update MongoDB Credentials

Open the `.env` file and replace `<db_username>` and `<db_password>` with your actual MongoDB Atlas credentials:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.deawwd9.mongodb.net/blogApp?retryWrites=true&w=majority&appName=Cluster0
```

**Example:**
```env
MONGODB_URI=mongodb+srv://john_doe:MySecurePassword123@cluster0.deawwd9.mongodb.net/blogApp?retryWrites=true&w=majority&appName=Cluster0
```

### 2. Start the Server

```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

### 3. Open Your Browser

Navigate to: **http://localhost:3000**

### 4. Create Your First Account

1. Click **"Register"** in the navbar
2. Fill in:
   - Username: `admin`
   - Email: `admin@example.com`
   - Password: `admin123`
3. Click **"Create Account"**

### 5. Login

1. Click **"Login"**
2. Enter your credentials
3. You're now logged in!

### 6. Create Your First Article

1. Click **"Create Article"** in navbar
2. Fill in:
   - Title: `My First Blog Post`
   - Content: `This is my first article on this amazing blog platform!`
   - Tags: `introduction, first-post`
   - Status: `Published`
3. Click **"Publish Article"**

### 7. Explore Features

- ✅ View all articles
- ✅ Read article details
- ✅ Add comments
- ✅ Edit your articles
- ✅ Delete your articles
- ✅ View your articles dashboard

---

## Creating an Admin User

To create an admin user, you need to manually update the database:

### Option 1: Using MongoDB Compass

1. Connect to your MongoDB Atlas cluster
2. Navigate to `blogApp` database → `users` collection
3. Find your user document
4. Edit the `role` field from `"user"` to `"admin"`
5. Save changes

### Option 2: Using MongoDB Shell

```javascript
use blogApp
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Option 3: Modify Registration Code (Temporary)

In `controllers/authController.js`, temporarily change line 51:

```javascript
// Before
role: 'user' // Default role

// After (temporary)
role: 'admin' // Make first user admin
```

Register a new account, then change it back to `'user'`.

---

## Testing the Application

### Test User Features

1. **Registration**
   - Create account with valid data
   - Try duplicate username/email (should fail)
   - Try weak password (should fail)

2. **Login**
   - Login with correct credentials
   - Try wrong password (should fail)
   - Try non-existent email (should fail)

3. **Articles**
   - Create new article
   - Edit your article
   - Delete your article
   - Try to edit someone else's article (should fail)

4. **Comments**
   - Add comment to article
   - Delete your comment
   - Try to delete someone else's comment (should fail)

### Test Admin Features

1. Login as admin user
2. Edit ANY article (not just yours)
3. Delete ANY article
4. Delete ANY comment

---

## Troubleshooting

### "Cannot connect to MongoDB"

**Solution:**
1. Check your MongoDB URI in `.env`
2. Ensure your IP is whitelisted in MongoDB Atlas:
   - Go to MongoDB Atlas Dashboard
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)

### "Port 3000 is already in use"

**Solution:**
```bash
# Kill the process using port 3000
npx kill-port 3000

# Or change the port in .env
PORT=3001
```

### "JWT token invalid"

**Solution:**
1. Clear browser cookies
2. Logout and login again
3. Check `JWT_SECRET` is set in `.env`

### "Module not found"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Project Structure Overview

```
Exam/
├── config/           # Database configuration
├── controllers/      # Business logic
├── middleware/       # Authentication & authorization
├── models/          # Database schemas
├── public/          # Static files (CSS, images)
├── routes/          # API routes
├── views/           # EJS templates
├── .env             # Environment variables
├── server.js        # Application entry point
└── README.md        # Documentation
```

---

## Available Routes

### Public Routes
- `GET /` - Home (redirects to articles)
- `GET /articles` - All articles
- `GET /articles/:id` - Single article
- `GET /auth/login` - Login page
- `GET /auth/register` - Registration page

### Protected Routes (Require Login)
- `GET /articles/my` - My articles
- `GET /articles/create` - Create article form
- `POST /articles/create` - Create article
- `GET /articles/:id/edit` - Edit article form
- `POST /articles/:id/edit` - Update article
- `POST /articles/:id/delete` - Delete article
- `POST /articles/:id/comments` - Add comment
- `POST /comments/:id/delete` - Delete comment
- `GET /auth/logout` - Logout

---

## Next Steps

1. ✅ Customize the design in `public/css/style.css`
2. ✅ Add more features (image upload, categories, etc.)
3. ✅ Deploy to production (Heroku, Vercel, Railway)
4. ✅ Add email notifications
5. ✅ Implement search functionality
6. ✅ Add pagination
7. ✅ Create user profiles

---

## Need Help?

- 📖 Read the [README.md](README.md) for detailed documentation
- 🔐 Read the [AUTHENTICATION_GUIDE.md](AUTHENTICATION_GUIDE.md) for security details
- 🐛 Check the troubleshooting section above
- 💬 Open an issue on GitHub

---

**Happy Blogging! 🎉**

# 📂 Project Structure - Visual Guide

```
Exam/ (Blog Application)
│
├── 📁 config/
│   └── database.js                 ⚙️ MongoDB connection configuration
│
├── 📁 controllers/
│   ├── authController.js           🔐 User registration, login, logout
│   ├── articleController.js        📝 Article CRUD operations
│   └── commentController.js        💬 Comment operations
│
├── 📁 middleware/
│   └── auth.js                     🛡️ JWT verification & authorization
│
├── 📁 models/
│   ├── User.js                     👤 User schema (username, email, password, role)
│   ├── Article.js                  📄 Article schema (title, content, tags, status)
│   └── Comment.js                  💭 Comment schema (content, author, article)
│
├── 📁 public/
│   └── 📁 css/
│       └── style.css               🎨 Modern CSS (1000+ lines, dark theme)
│
├── 📁 routes/
│   ├── authRoutes.js               🔑 /auth/* endpoints
│   ├── articleRoutes.js            📰 /articles/* endpoints
│   └── commentRoutes.js            💬 /comments/* endpoints
│
├── 📁 views/
│   ├── 📁 articles/
│   │   ├── articleList.ejs         📋 All articles page
│   │   ├── myArticles.ejs          📝 User's articles dashboard
│   │   ├── articleForm.ejs         ✏️ Create/Edit article form
│   │   └── articleItem.ejs         📖 Single article detail page
│   │
│   ├── 📁 auth/
│   │   ├── login.ejs               🔓 Login page
│   │   └── register.ejs            📝 Registration page
│   │
│   ├── 📁 partials/
│   │   └── navbar.ejs              🧭 Reusable navigation bar
│   │
│   ├── 404.ejs                     ❌ Page not found
│   ├── error.ejs                   ⚠️ Generic error page
│   └── layout.ejs                  📐 Main layout template
│
├── 📁 node_modules/                📦 Dependencies (140 packages)
│
├── .env                            🔒 Environment variables (MongoDB URI, JWT secret)
├── .gitignore                      🚫 Git ignore rules
├── package.json                    📋 Project metadata & dependencies
├── package-lock.json               🔐 Dependency lock file
├── server.js                       🚀 Application entry point
│
└── 📚 Documentation/
    ├── README.md                   📖 Main documentation
    ├── AUTHENTICATION_GUIDE.md     🔐 JWT & security guide
    ├── QUICKSTART.md               ⚡ Quick setup guide
    ├── FEATURES.md                 ✅ Feature checklist (160+)
    ├── PROJECT_SUMMARY.md          📊 Project overview
    └── FOLDER_STRUCTURE.md         📂 This file
```

---

## 🔄 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Login   │  │ Register │  │ Articles │  │ Comments │   │
│  │  Page    │  │   Page   │  │   Page   │  │  Section │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP Requests
┌─────────────────────────────────────────────────────────────┐
│                      SERVER (Express.js)                     │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    MIDDLEWARE LAYER                     │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Body    │  │  Cookie  │  │   Auth   │            │ │
│  │  │  Parser  │  │  Parser  │  │ Verify   │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
│                            ↓                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                      ROUTES LAYER                       │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │   Auth   │  │ Articles │  │ Comments │            │ │
│  │  │  Routes  │  │  Routes  │  │  Routes  │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
│                            ↓                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                   CONTROLLERS LAYER                     │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │   Auth   │  │ Articles │  │ Comments │            │ │
│  │  │Controller│  │Controller│  │Controller│            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
│                            ↓                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                     MODELS LAYER                        │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │   User   │  │ Article  │  │ Comment  │            │ │
│  │  │  Model   │  │  Model   │  │  Model   │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            ↕ Mongoose
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB Atlas)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │  users   │  │ articles │  │ comments │                 │
│  │collection│  │collection│  │collection│                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌──────────────┐
│ User enters  │
│ credentials  │
└──────┬───────┘
       ↓
┌──────────────────────┐
│ POST /auth/login     │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ authController.login │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Find user in DB      │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Compare password     │
│ (bcrypt.compare)     │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Generate JWT token   │
│ { userId, role }     │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Set HTTP-only cookie │
│ res.cookie('token')  │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Redirect to home     │
└──────────────────────┘
```

---

## 🛡️ Protected Route Flow

```
┌──────────────┐
│ User requests│
│ /articles/my │
└──────┬───────┘
       ↓
┌──────────────────────┐
│ authenticate()       │
│ middleware           │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Read token from      │
│ req.cookies.token    │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Verify JWT token     │
│ jwt.verify()         │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Extract userId       │
│ from token payload   │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Find user in DB      │
│ User.findById()      │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Attach to request    │
│ req.user = user      │
└──────┬───────────────┘
       ↓
┌──────────────────────┐
│ Continue to          │
│ route handler        │
└──────────────────────┘
```

---

## 📊 Database Relationships

```
┌─────────────────────┐
│       User          │
│ ─────────────────── │
│ _id                 │◄──────┐
│ username            │       │
│ email               │       │
│ password (hashed)   │       │
│ role (admin/user)   │       │
│ articles: [...]     │───┐   │
│ createdAt           │   │   │
│ updatedAt           │   │   │
└─────────────────────┘   │   │
                          │   │
                          ↓   │
                    ┌─────────────────────┐
                    │      Article        │
                    │ ─────────────────── │
                    │ _id                 │
                    │ title               │
                    │ content             │
                    │ excerpt             │
                    │ author (ref)        │───┘
                    │ comments: [...]     │───┐
                    │ tags: [...]         │   │
                    │ status              │   │
                    │ views               │   │
                    │ createdAt           │   │
                    │ updatedAt           │   │
                    └─────────────────────┘   │
                                              │
                                              ↓
                                    ┌─────────────────────┐
                                    │      Comment        │
                                    │ ─────────────────── │
                                    │ _id                 │
                                    │ content             │
                                    │ author (ref)        │───┐
                                    │ article (ref)       │───┘
                                    │ createdAt           │
                                    │ updatedAt           │
                                    └─────────────────────┘
```

---

## 🎨 CSS Architecture

```
style.css (1000+ lines)
│
├── 🎨 ROOT VARIABLES
│   ├── Color Palette (primary, secondary, accent)
│   ├── Neutral Colors (backgrounds, text)
│   ├── Shadows & Effects
│   ├── Spacing System
│   ├── Border Radius
│   ├── Transitions
│   └── Typography
│
├── 🔄 RESET & BASE
│   ├── Box-sizing reset
│   ├── Body styles
│   └── Animated background
│
├── ✏️ TYPOGRAPHY
│   ├── Headings (h1-h6)
│   ├── Paragraphs
│   └── Links
│
├── 🧭 NAVIGATION
│   ├── Navbar
│   ├── Navbar brand
│   ├── Navbar menu
│   └── Mobile toggle
│
├── 🔘 BUTTONS
│   ├── Base button styles
│   ├── Button variants (primary, secondary, danger)
│   └── Button sizes
│
├── 📋 FORMS
│   ├── Form groups
│   ├── Input fields
│   ├── Textareas
│   └── Validation styles
│
├── 🎴 CARDS & LAYOUTS
│   ├── Article cards
│   ├── Auth cards
│   └── Comment cards
│
├── 📱 RESPONSIVE DESIGN
│   ├── Mobile (≤ 480px)
│   ├── Tablet (481px - 768px)
│   └── Desktop (> 768px)
│
└── ✨ ANIMATIONS
    ├── Keyframes
    ├── Transitions
    └── Hover effects
```

---

## 📦 Dependencies Tree

```
Production Dependencies:
├── express@4.18.2
│   └── (Web framework)
├── ejs@3.1.9
│   └── (Template engine)
├── mongoose@8.0.3
│   └── (MongoDB ODM)
├── body-parser@1.20.2
│   └── (Request body parsing)
├── jsonwebtoken@9.0.2
│   └── (JWT authentication)
├── cookie-parser@1.4.6
│   └── (Cookie handling)
├── bcryptjs@2.4.3
│   └── (Password hashing)
├── dotenv@16.3.1
│   └── (Environment variables)
└── Total: 140 packages (including sub-dependencies)

Development Dependencies:
└── nodemon@3.0.2
    └── (Auto-restart on changes)
```

---

## 🔄 Request-Response Cycle

```
1. CLIENT REQUEST
   ↓
2. EXPRESS SERVER receives request
   ↓
3. MIDDLEWARE processes request
   ├── Body parser (parse form data)
   ├── Cookie parser (parse cookies)
   └── Auth middleware (verify JWT)
   ↓
4. ROUTER matches URL pattern
   ↓
5. CONTROLLER handles business logic
   ├── Validate input
   ├── Query database (Mongoose)
   └── Process data
   ↓
6. MODEL interacts with MongoDB
   ├── CRUD operations
   └── Data validation
   ↓
7. CONTROLLER prepares response
   ├── Render EJS template
   └── Pass data to view
   ↓
8. VIEW (EJS) generates HTML
   ├── Inject dynamic data
   └── Include partials
   ↓
9. SERVER sends response to client
   ↓
10. BROWSER renders HTML + CSS
```

---

## 🎯 MVC Pattern Implementation

```
┌─────────────────────────────────────────┐
│              MODEL (M)                   │
│  ┌─────────────────────────────────┐   │
│  │ User.js, Article.js, Comment.js │   │
│  │ • Define schemas                 │   │
│  │ • Validate data                  │   │
│  │ • Database operations            │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                  ↕
┌─────────────────────────────────────────┐
│            CONTROLLER (C)                │
│  ┌─────────────────────────────────┐   │
│  │ authController.js               │   │
│  │ articleController.js            │   │
│  │ commentController.js            │   │
│  │ • Handle requests                │   │
│  │ • Business logic                 │   │
│  │ • Call models                    │   │
│  │ • Render views                   │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                  ↕
┌─────────────────────────────────────────┐
│               VIEW (V)                   │
│  ┌─────────────────────────────────┐   │
│  │ EJS Templates                    │   │
│  │ • articleList.ejs                │   │
│  │ • myArticles.ejs                 │   │
│  │ • articleForm.ejs                │   │
│  │ • articleItem.ejs                │   │
│  │ • login.ejs, register.ejs        │   │
│  │ • Display data to user           │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

## 📈 Scalability Considerations

```
Current Structure:
├── Modular architecture ✅
├── Separation of concerns ✅
├── Reusable components ✅
└── Clean code organization ✅

Future Enhancements:
├── Add services layer
├── Implement caching (Redis)
├── Add API versioning
├── Implement rate limiting
├── Add logging system
├── Implement testing (Jest)
└── Add CI/CD pipeline
```

---

## 🎓 Learning Path

```
Beginner → Intermediate → Advanced
   ↓            ↓            ↓
Start here   Current     Future
   │         Project    Features
   │            │           │
   ├─ HTML     ├─ JWT      ├─ Microservices
   ├─ CSS      ├─ bcrypt   ├─ Docker
   ├─ JS       ├─ Cookies  ├─ Kubernetes
   ├─ Node.js  ├─ RBAC     ├─ GraphQL
   ├─ Express  ├─ Mongoose ├─ WebSockets
   ├─ MongoDB  ├─ EJS      ├─ Redis
   └─ Git      └─ MVC      └─ Testing
```

---

**This structure is designed for clarity, maintainability, and scalability!** 🚀

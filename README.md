# 💍 Weddora — Your Wedding, Beautifully Planned

\<p align="center">   \<img src="Weddora Floral Gold Monogram Logo.png" alt="Weddora Logo" width="180" /> \</p>

\<h3 align="center">Thoughtful planning for the day you will always remember.\</h3>

\<p align="center">
&#x20; Discover trusted wedding vendors, explore services, and bring every detail of your special day together in one place.
\</p>

\<p align="center">
&#x20; \<a href="[https://weddora-by-minul.vercel.app/](https://weddora-by-minul.vercel.app/)">\<strong>🌐 Live Demo\</strong>\</a>
\</p>

---
## Demo Credentials 
Admin Email: theadmin@gmail.com
Admin Password: 12TheAdmin34
## ✨ About Weddora

**Weddora** is a full-stack wedding service marketplace designed to make wedding planning easier, more organized, and more enjoyable.

It connects customers with wedding service providers through a single platform where users can discover services, explore vendors, and submit booking requests.

Whether someone is looking for a photographer, a beautiful wedding venue, catering, decoration, or makeup services, Weddora helps bring everything together.

The platform also provides dedicated dashboards for vendors and administrators to manage services, bookings, and platform activities.

## 🚀 Features

### 👰 For Customers

- Browse wedding services across multiple categories.
- Search and filter services by category and location.
- Explore service details and vendor information.
- Submit booking requests with event details.
- Manage booking requests and track their status.
- Secure authentication and protected routes.

### 💼 For Vendors

- Dedicated vendor dashboard.
- Add and manage wedding services.
- Submit services for approval.
- Monitor service approval status.
- Manage customer booking requests.
- Subscription-based service management.

### 🛡️ For Administrators

- Dedicated admin dashboard.
- Manage platform users.
- Manage and moderate vendor services.
- Control user access and platform activities.

### 💐 Service Categories

- Photography & Videography
- Wedding Venues
- Decoration & Florist
- Catering Services
- Makeup & Styling
- Wedding Fashion

## 🛠️ Tech Stack

| Technology   | Purpose               |
| ------------ | --------------------- |
| Next.js      | Frontend framework    |
| React.js     | User interface        |
| TypeScript   | Type safety           |
| Tailwind CSS | Styling               |
| shadcn/ui    | UI components         |
| Node.js      | Backend runtime       |
| Express.js   | REST API              |
| MongoDB      | Database              |
| Better Auth  | Authentication        |
| Stripe       | Subscription payments |
| Vercel       | Frontend deployment   |

## 🏗️ Project Architecture

Weddora follows a full-stack architecture with a Next.js frontend and a separate Express.js backend.

```text
Weddora
│
├── Frontend (Next.js)
│   ├── App Router
│   ├── Components
│   ├── Authentication
│   ├── Customer Dashboard
│   ├── Vendor Dashboard
│   └── Admin Dashboard
│
└── Backend (Express.js)
    ├── REST API
    ├── Authentication Integration
    ├── Services Management
    ├── Booking Management
    ├── User Management
    └── MongoDB Database
```

## ⚙️ Getting Started

Follow these instructions to run Weddora locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd weddora
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=YOUR_BACKEND_API_URL
BETTER_AUTH_URL=YOUR_BETTER_AUTH_URL
```

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
BETTER_AUTH_SECRET=YOUR_AUTH_SECRET
BETTER_AUTH_URL=YOUR_FRONTEND_URL
STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY
```

Add any other environment variables required by your implementation.

### 4. Run the Application

Start the backend:

```bash
npm run dev
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

*Note: Adjust directory names and environment variables according to your actual repository structure.*

## 🎨 Design Philosophy

Weddora uses a warm, elegant, and minimal visual identity inspired by wedding aesthetics.

The design focuses on:

- Soft neutral backgrounds.
- Elegant golden accents.
- Clean typography.
- Simple navigation.
- Responsive layouts.
- A consistent experience across dashboards.

## 🔮 Future Improvements

- Enhanced booking and payment workflows.
- Real-time booking notifications.
- Vendor reviews and ratings.
- Improved service discovery and recommendations.
- More advanced analytics for administrators.
- Additional security and performance improvements.

## 👨‍💻 Developer

**MohaiMinul**

Electronics and Communication Engineering Student | Junior JavaScript Developer

I'm passionate about building full-stack web applications and exploring modern web technologies.

\<p align="left">
&#x20; \<a href="[https://github.com/Minul-lab](https://github.com/Minul-lab)">GitHub\</a> •
&#x20; \<a href="[https://www.linkedin.com/in/md-mohaiminul-a56429373/](https://www.linkedin.com/in/md-mohaiminul-a56429373/)">LinkedIn\</a>
\</p>

---

\<p align="center">   Made with ❤️ and ☕ by MohaiMinul   \<br />   \<strong>Weddora — Made for the moments that matter.\</strong> \</p>

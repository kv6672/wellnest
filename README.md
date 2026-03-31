# WellNest - Wellness Health Tracking App

A comprehensive health and wellness tracking application built with Next.js 16, React, Tailwind CSS, and shadcn/ui components.

## 🎯 Features

### Frontend Features Implemented
- **Landing Page**: Engaging hero section with features showcase
- **Authentication**: Login and signup pages with form validation
- **Dashboard**: Personalized wellness dashboard with quick stats and charts
- **Profile Management**: Edit personal health information, track weight with BMI calculations
- **Goals Tracking**: Set and manage health goals with progress tracking
- **Daily Logging**: Log food, water intake, workouts, and sleep
- **Health History**: Store and manage medical conditions and allergies
- **Achievements**: Earn badges and celebrate milestones (gamification)
- **Settings**: User preferences and account management
- **Responsive Design**: Mobile-first, works on all devices

### Technical Features
- **Modern UI/UX**: Clean, wellness-focused design with teal/green color scheme
- **Chart Integration**: Real-time data visualization with Recharts
- **Form Validation**: Comprehensive input validation
- **State Management**: React hooks for local state management
- **Protected Routes**: Dashboard protected by authentication check
- **Responsive Layout**: Sidebar navigation with mobile toggle

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wellnest
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
app/
├── page.tsx                      # Landing page
├── layout.tsx                    # Root layout
├── login/
│   └── page.tsx                 # Login page
├── signup/
│   └── page.tsx                 # Signup page
└── dashboard/
    ├── layout.tsx               # Dashboard layout with sidebar
    ├── page.tsx                 # Dashboard home
    ├── profile/
    │   └── page.tsx             # Profile & weight tracking
    ├── goals/
    │   └── page.tsx             # Goals management
    ├── daily-log/
    │   └── page.tsx             # Daily activity logging
    ├── health-history/
    │   └── page.tsx             # Medical conditions & allergies
    ├── achievements/
    │   └── page.tsx             # Badges & milestones
    └── settings/
        └── page.tsx             # User settings

components/
└── ui/                          # shadcn/ui components

app/globals.css                  # Tailwind CSS with design tokens
```

## 🎨 Design System

### Color Palette (Wellness-Focused)
- **Primary**: Teal (`oklch(0.54 0.15 200)`) - Main actions & highlights
- **Secondary**: Mint Green (`oklch(0.65 0.12 160)`) - Accents
- **Accent**: Aqua (`oklch(0.68 0.14 150)`) - Special highlights
- **Neutral**: Grays & whites for backgrounds and text

### Typography
- **Headings**: Geist (sans-serif)
- **Body**: Geist (sans-serif)
- **Monospace**: Geist Mono

## 💾 Data Storage (Frontend)

Currently using localStorage for demo purposes:
- User authentication state
- Health metrics (weight, goals, logs)
- User preferences

**Note**: For production, connect to a backend database (Supabase, Neon, or similar)

## 🔐 Authentication Flow

**Currently Demo Mode** (localStorage-based):
1. User signs up with email, password, name, and age
2. Credentials stored in localStorage
3. Login checks localStorage for user
4. Logout clears session

**For Production**: Replace with proper backend authentication (JWT, sessions, etc.)

## 📊 Pages Breakdown

| Page | Purpose | Features |
|------|---------|----------|
| `/` | Landing | Feature showcase, pricing, CTA |
| `/login` | Authentication | Email/password login |
| `/signup` | Registration | User account creation |
| `/dashboard` | Overview | Daily metrics, charts, quick access |
| `/dashboard/profile` | Health Info | Personal data, weight tracking, BMI |
| `/dashboard/goals` | Goal Management | Set and track wellness goals |
| `/dashboard/daily-log` | Logging | Food, water, workouts, sleep |
| `/dashboard/health-history` | Medical | Conditions, allergies, medications |
| `/dashboard/achievements` | Gamification | Badges and milestones |
| `/dashboard/settings` | Preferences | Account settings |

## 🔧 Customization

### Adding New Features

1. **New Dashboard Page**:
   ```bash
   mkdir -p app/dashboard/new-feature
   touch app/dashboard/new-feature/page.tsx
   ```

2. **Update Navigation** in `app/dashboard/layout.tsx`:
   ```tsx
   { icon: IconName, label: 'New Feature', href: '/dashboard/new-feature' }
   ```

### Styling

All components use Tailwind CSS v4 with design tokens in `globals.css`. To customize:

1. Edit color values in `globals.css` (--primary, --secondary, etc.)
2. Update font in layout.tsx if needed
3. Components auto-apply theme

## 📚 Key Dependencies

- **Next.js 16**: React framework with App Router
- **React 19.2**: UI library
- **Tailwind CSS v4**: Utility-first CSS
- **shadcn/ui**: Pre-built components
- **Recharts**: Chart library
- **Lucide React**: Icon library
- **React Hook Form**: Form handling (prepared for expansion)

## 🚢 Deployment

1. Push to GitHub
2. Connect to Vercel
3. Environment variables (if needed):
   - `NEXT_PUBLIC_API_URL` (for backend)
4. Deploy with one click

## 🎓 Next Steps for Backend Integration

1. **Set up database**: Supabase, Neon, or AWS Aurora
2. **Create API routes**: `/api/auth`, `/api/profile`, `/api/logs`
3. **Replace localStorage**: Connect frontend to backend
4. **Add validation**: Server-side validation
5. **Implement RLS**: Row-level security for data

## 📝 Notes

- All form fields are validated on the client side
- Charts use demo data (static)
- Weight tracking shows historical progress
- Achievement system is template-ready for backend
- Admin dashboard can be added to `/admin` route

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Contact: support@wellnest.app

---

**Built with ❤️ for your wellness journey**

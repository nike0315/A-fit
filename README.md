# H O S - House Of Strength

A full-stack, production-ready gym website built with Next.js 16, TypeScript, MongoDB, and Tailwind CSS.

## Features

### Frontend
- 🎨 Dark, powerful gym theme (Black, Red, Steel Gray)
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🎯 SEO optimized pages
- 🔄 Loading states and skeletons
- 🎭 Animated counters and scroll effects

### Pages
1. **Home** - Hero section, stats, features, testimonials, pricing
2. **About** - Story, mission, vision, timeline, location
3. **Programs** - Weight Training, Cardio, CrossFit, Strength Training, Personal Training
4. **Trainers** - Team profiles with modal popups
5. **Gallery** - Image gallery with lightbox
6. **Contact** - Contact form with Google Maps integration
7. **Membership** - Pricing plans and FAQs
8. **Login/Signup** - Secure authentication
9. **User Dashboard** - Profile, membership status, quick actions
10. **Admin Dashboard** - User management, contact submissions, analytics

### Backend
- 🔐 JWT-based authentication with HTTP-only cookies
- 🔒 Password hashing with bcrypt
- 📊 MongoDB with Mongoose ODM
- 🛡️ Protected routes with middleware
- 👥 Role-based access control (User/Admin)
- 📝 Contact form with database storage

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Database:** MongoDB with Mongoose
- **Authentication:** Custom JWT + bcrypt
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Fonts:** Bebas Neue (headings), Inter (body)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

### Creating an Admin User

To create an admin user, you'll need to manually set the `role` field to `"admin"` in your MongoDB database after signing up, or you can create a seed script.

## Project Structure

```
├── app/
│   ├── (pages)/
│   │   ├── about/
│   │   ├── programs/
│   │   ├── trainers/
│   │   ├── gallery/
│   │   ├── contact/
│   │   ├── membership/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/
│   │   └── admin/
│   ├── api/
│   │   ├── auth/
│   │   ├── contact/
│   │   ├── user/
│   │   └── admin/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/ (shadcn components)
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── animated-counter.tsx
├── lib/
│   ├── mongodb.ts
│   ├── auth.ts
│   ├── get-user.ts
│   └── utils.ts
├── models/
│   ├── User.ts
│   ├── Program.ts
│   └── Contact.ts
└── types/
    └── global.d.ts
```

## Environment Variables

Required environment variables:

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation (use a strong random string)

## Database Models

### User
- name, email, password (hashed)
- role: "user" | "admin"
- phone (optional)
- membershipStatus: "inactive" | "active" | "expired"
- membershipPlan, membershipStartDate, membershipEndDate

### Contact
- name, email, phone (optional), message
- status: "new" | "read" | "replied"

### Program
- title, description, image
- price, duration, features[]

## Features Breakdown

### Authentication
- Secure signup with password hashing
- Login with JWT tokens stored in HTTP-only cookies
- Protected routes with middleware
- Role-based access (User/Admin)

### User Dashboard
- View profile information
- Check membership status and validity
- Access to membership plans
- Profile update (coming soon)

### Admin Dashboard
- View all registered users
- Manage membership statuses
- View contact form submissions
- Analytics and statistics

## Security Features

- ✅ Password hashing with bcrypt (12 rounds)
- ✅ JWT tokens with 7-day expiration
- ✅ HTTP-only cookies for token storage
- ✅ Protected API routes
- ✅ Role-based authorization
- ✅ Input validation
- ✅ Secure middleware

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### MongoDB Setup

1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Add it to your environment variables

## Customization

### Colors
Edit `app/globals.css` to customize the color scheme:
- Primary (Red): `--primary`
- Secondary (Steel Gray): `--secondary`
- Background (Black): `--background`

### Content
- Update gym details in footer and contact page
- Modify programs in `app/programs/page.tsx`
- Update trainer profiles in `app/trainers/page.tsx`
- Change testimonials in `app/page.tsx`

## Support

For support, email info@houseofstrength.com or visit the contact page.

## License

This project is built for House Of Strength gym in Ratlam, Madhya Pradesh, India.

---

Built with ❤️ by v0

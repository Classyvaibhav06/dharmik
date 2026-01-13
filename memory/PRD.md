# The Grill Restaurant Website - Product Requirements Document

## Original Problem Statement
Create a professional, high-converting restaurant website for **The Grill**, a premium dining destination in Jabalpur, Madhya Pradesh, specializing in North Indian, Chinese, and Continental cuisine with an emphasis on exceptional non-vegetarian dishes.

## User Personas
1. **Primary**: Families and food enthusiasts aged 25-50
2. **Secondary**: Young professionals, couples seeking quality dining experiences
3. **Tertiary**: Party/event organizers needing private dining spaces (40-50 person capacity)

## Core Requirements (Static)
- Multi-page website with 7+ pages
- Mobile-first responsive design
- Red/Burgundy color theme (#E84118, #C0392B)
- Gold accents (#F39C12) for secondary CTAs
- Serif fonts (Playfair Display) for headings
- Sans-serif fonts (Poppins) for body text
- Contact forms with validation
- Google Maps integration
- Image gallery with lightbox
- Testimonials showcase
- Click-to-call phone numbers

## What's Been Implemented (December 13, 2024)

### Frontend Implementation (Mock Data Phase)
**Status**: ✅ Complete

**Pages Created** (7 pages):
1. **Home Page** (`/`)
   - Hero section with restaurant background
   - Featured highlights (4 feature cards)
   - Signature dishes showcase (8 dishes)
   - Why Choose Us section (4 reasons)
   - Customer testimonials (6 reviews)
   - CTA section
   - Statistics bar

2. **Menu Page** (`/menu`)
   - Category tabs (6 categories)
   - Menu items with descriptions and prices
   - Chef's must-try recommendations section
   - Pricing disclaimer

3. **About Page** (`/about`)
   - Our story section
   - What makes us special (4 cards)
   - Our chef section
   - Our values (4 values)

4. **Events Page** (`/events`)
   - Event space overview
   - Event features (4 features)
   - Booking process (3 steps)
   - Event booking form with validation

5. **Gallery Page** (`/gallery`)
   - Filter tabs (All, Food, Ambience)
   - Image grid (12 images)
   - Lightbox functionality

6. **Testimonials Page** (`/testimonials`)
   - Rating summary card
   - Testimonials grid (6+ reviews)
   - Featured testimonials section
   - Google reviews link

7. **Contact Page** (`/contact`)
   - Contact information with icons
   - Contact form with validation
   - Google Maps embed
   - Quick actions section

**Components Created**:
- `Header.jsx` - Fixed navigation with mobile menu
- `Footer.jsx` - 4-column footer with social links
- Mock data file (`mock.js`) with all restaurant data

**Design Implementation**:
- ✅ Red/Burgundy primary color (#E84118)
- ✅ Gold secondary color (#F39C12)
- ✅ Charcoal accent (#2C3E50)
- ✅ Playfair Display for headings
- ✅ Poppins for body text
- ✅ Smooth animations and hover effects
- ✅ Mobile-responsive layout
- ✅ Professional button styles with hover states

**Functionality**:
- ✅ React Router navigation working
- ✅ Scroll to top on route change
- ✅ Mobile hamburger menu
- ✅ Form validation and mock submission
- ✅ Gallery lightbox
- ✅ Click-to-call phone links
- ✅ Social media links
- ✅ Image filtering in gallery

## Architecture
- **Frontend**: React 19.0.0 with React Router
- **Styling**: Tailwind CSS + Custom CSS (App.css)
- **Components**: Functional components with hooks
- **Images**: Unsplash placeholder images
- **Data**: Mock data in `/frontend/src/mock.js`

## Next Tasks (Prioritized)

### P0 - Critical (Ready for Launch)
✅ All frontend pages created
✅ Navigation and routing implemented
✅ Mock data fully functional
✅ Responsive design working
- [ ] Replace placeholder images with real restaurant photos
- [ ] Update restaurant address in mock.js and Contact page
- [ ] Test all forms and interactions

### P1 - Important (Backend Development)
- [ ] Set up MongoDB models for:
  - Reservations
  - Event bookings
  - Contact form submissions
  - Newsletter signups (if needed)
- [ ] Create FastAPI endpoints:
  - POST `/api/reservations` - Table reservation
  - POST `/api/events` - Event booking inquiry
  - POST `/api/contact` - Contact form submission
  - GET `/api/menu` - Fetch menu items
  - GET `/api/testimonials` - Fetch reviews
- [ ] Integrate frontend forms with backend APIs
- [ ] Add email notifications for form submissions
- [ ] Admin dashboard for managing bookings (future)

### P2 - Nice to Have (Enhancements)
- [ ] Instagram feed integration (if API access available)
- [ ] Online ordering system integration
- [ ] Real-time table availability checker
- [ ] SMS notifications for bookings
- [ ] Customer review submission form
- [ ] Photo upload for events
- [ ] Multi-language support (Hindi/English)

## Technical Notes
- Using placeholder Unsplash images for all food and ambience photos
- Google Maps embed uses placeholder coordinates for Jabalpur
- Forms show success messages but don't persist data yet
- All CTAs functional (click-to-call, email, external links)
- WhatsApp integration ready (needs actual WhatsApp Business number)

## Business Enhancement Suggestions
Would you like to add an **online ordering system** or integrate with existing food delivery platforms (Zomato/Swiggy) to increase revenue? This could capture customers who prefer delivery and boost weekday orders.

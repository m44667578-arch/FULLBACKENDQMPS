# School Management System Design Guidelines

## Design Approach

**Selected Approach:** Design System - Material Design with educational refinements

**Justification:** This school management system requires a robust, information-dense interface that prioritizes usability, accessibility, and clarity across multiple user roles (Principal, Teachers, Students, Parents). Material Design provides excellent patterns for data tables, forms, cards, and role-based navigation while maintaining professional consistency.

**Key Design Principles:**
- Clarity and hierarchy for complex data presentation
- Trust and professionalism for educational institution credibility
- Role-based visual distinction without overwhelming users
- Efficiency in navigation and task completion

---

## Typography

**Font Families:**
- Primary: 'Inter' - for UI elements, buttons, navigation (400, 500, 600, 700 weights)
- Secondary: 'Merriweather' - for hero headlines and section titles (400, 700 weights)
- System Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

**Typography Scale:**
- Hero Headline: 48px (desktop) / 32px (mobile) - Merriweather Bold
- Page Title: 36px (desktop) / 24px (mobile) - Inter SemiBold
- Section Heading: 24px - Inter SemiBold
- Card Title: 18px - Inter Medium
- Body Text: 16px - Inter Regular
- Small Text/Labels: 14px - Inter Regular
- Caption: 12px - Inter Regular

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20 (e.g., p-4, m-8, gap-6)

**Grid Structure:**
- Public Pages: max-w-7xl container with px-4 (mobile) to px-8 (desktop)
- Dashboard Pages: Full-width with sidebar navigation, content area max-w-6xl
- Card Grids: 1 column (mobile), 2 columns (tablet), 3 columns (desktop) with gap-6

**Section Spacing:**
- Public pages: py-16 (mobile) to py-24 (desktop) between sections
- Dashboard sections: py-8 consistent spacing
- Component internal padding: p-6 for cards, p-4 for smaller elements

---

## Component Library

### Navigation

**Public Website Header:**
- Sticky navigation with school logo (left), horizontal menu (center), Login/Signup buttons (right)
- Mobile: Hamburger menu with slide-in drawer
- Height: 72px desktop / 64px mobile
- Navigation items with subtle underline on active state

**Dashboard Sidebar:**
- Fixed left sidebar (240px wide) with collapsible mobile drawer
- Role-based navigation items with icons (Heroicons)
- Active state: subtle background highlight with left border accent
- User profile section at top with role badge (Principal/Teacher/Student/Parent)
- Logout button at bottom

### Cards & Containers

**Dashboard Cards:**
- Elevated cards with rounded corners (rounded-lg)
- Shadow depth: subtle shadow for default, elevated shadow on hover
- Padding: p-6 for content
- Header section with title and optional action buttons
- Divider between header and content (border-b with subtle treatment)

**Stats Cards:**
- Compact cards for metrics (Students Enrolled: 950+, Staff: 16+)
- Large number display with label below
- Icon accent in corner
- Grid layout: 2 columns (mobile) to 4 columns (desktop)

### Forms & Inputs

**Form Layout:**
- Single column forms for signup/login
- Two-column grids for data-heavy forms (registration, results)
- Field spacing: space-y-6 for form groups
- Label above input with required asterisk indicator
- Helper text below input in smaller size

**Input Fields:**
- Height: 44px for touch-friendly interaction
- Rounded corners: rounded-md
- Border with focus state treatment
- Padding: px-4 py-2
- Consistent validation states (success, error) with icon indicators

**Buttons:**
- Primary: Solid background, height 44px, rounded-md, px-6 py-2
- Secondary: Outlined with border, same dimensions
- Text buttons for tertiary actions
- Icon buttons for actions (edit, delete) - 40px square

### Data Display

**Tables:**
- Full-width with horizontal scroll on mobile
- Striped rows for readability
- Header row with semibold text
- Cell padding: px-4 py-3
- Action column (right-aligned) with icon buttons
- Pagination at bottom

**Student Results Display:**
- Card-based layout with subject cards in grid
- Each card shows: Subject name, Marks obtained/Total, visual progress indicator
- Summary card: Total percentage, Position, Remarks
- Print/Download button for results

**Attendance Calendar:**
- Monthly calendar view with color-coded attendance status
- Legend for Present/Absent/Holiday/Leave
- Mobile: List view alternative

### Modals & Overlays

**Approval Modal (Principal):**
- Centered overlay with max-width-lg
- User details preview with avatar placeholder
- Approve/Reject buttons prominently displayed
- Close on backdrop click with confirmation

**Upload Modals:**
- Drag-and-drop area with file type indicators
- Preview thumbnails for images/videos
- Progress bar during upload
- Success confirmation message

### Gallery & Media

**Gallery Grid:**
- Masonry-style layout for mixed aspect ratios
- 1 column (mobile) to 3 columns (desktop)
- Hover overlay with description text
- Lightbox for full-size viewing
- Filter options by category/date

**Event Cards:**
- Featured image at top (16:9 aspect ratio)
- Title, date, and truncated description
- "Read More" link to full event page
- Grid: 1-2-3 column responsive layout

---

## Page-Specific Layouts

### Public Home Page

**Hero Section:**
- Large hero image showcasing school building/students (full-width, height 85vh)
- Overlay gradient for text readability
- School name, tagline, and primary CTA buttons (Admission, Login) with blurred backgrounds
- Stats bar overlay at bottom (Students: 950+, Staff: 16+)

**Sections (in order):**
1. About Preview - Two-column: Text (left) + Image (right)
2. Featured Events - Three-column card grid
3. Testimonials - Two-column cards with role badges
4. Quick Links - Four-column grid (Admission, Contact, Gallery, Login)
5. Footer - Three-column: School info, Quick links, Contact details

### About Us Page

- Hero section with breadcrumb navigation
- History section: Timeline layout with year markers
- Vision & Motive: Side-by-side cards with icons
- Image gallery showcasing facilities

### Dashboard Pages (All Roles)

**Layout Structure:**
- Sidebar navigation (left, 240px)
- Top bar with page title and user info (right)
- Main content area with breadcrumbs
- Cards and tables for data presentation
- FAB (Floating Action Button) for primary actions where applicable

---

## Accessibility & Interaction

**Focus States:** All interactive elements have visible focus indicators (2px offset ring)

**Touch Targets:** Minimum 44px height/width for all clickable elements

**Screen Reader Support:** Proper ARIA labels on all form inputs, buttons, and navigation elements

**Keyboard Navigation:** Full keyboard support for forms, tables, and navigation

**Loading States:** Skeleton loaders for tables and cards, spinner for buttons

**Empty States:** Friendly illustrations with helpful text for empty data tables/lists

---

## Images

**Required Images:**

1. **Home Page Hero:** Full-width professional photograph of school building or students in classroom setting, vibrant and welcoming (1920x1080px minimum)

2. **About Us:** 3-4 images showing school facilities, classrooms, playground, computer lab (landscape orientation, 1200x800px)

3. **Event Thumbnails:** Placeholder for principal-uploaded events (16:9 ratio, min 800x450px)

4. **Gallery:** Mixed aspect ratios for principal-uploaded photos/videos

5. **Testimonials:** Circular avatar placeholders (120x120px) for students/parents/alumni

6. **Role Icons:** Use Heroicons for dashboard sidebar and role badges

**Image Treatment:** All images should have proper alt text, lazy loading, and responsive sizing with object-fit cover for consistency.
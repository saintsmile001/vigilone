Build a production-ready landing page for a startup called "SafeTap".

TECH STACK

- Vue 3
- Vite
- Tailwind CSS
- Vue Router
- Supabase
- Mobile-first responsive design
- Modern animations
- SEO optimized
- Fast loading
- Accessibility compliant

BUSINESS CONTEXT

SafeTap is a personal safety platform designed for Nigerians.

The purpose of this landing page is NOT to sell immediately.

The purpose is to validate market demand before inventory is imported.

We want to determine:

1. How many people are interested.
2. Which package is more attractive.
3. Who the buyers are.
4. Whether users are willing to pay.

TARGET AUDIENCE

- Women
- Students
- Parents
- Travelers
- Business owners
- Professionals

PRODUCTS

SAFE TAP ESSENTIAL
Price: ₦30,000

Features:

- SOS Button
- Emergency Contact Alerts
- GPS Location Sharing
- Loud Safety Alarm
- Smartphone Connected

SAFE TAP GUARDIAN
Price: ₦70,000

Features:

- Advanced SOS Protection
- Real-Time Tracking
- Enhanced Monitoring
- Priority Emergency Features
- Designed for high-risk situations

DESIGN STYLE

- Premium security-tech aesthetic
- Modern SaaS landing page
- Clean
- Professional
- Trustworthy
- Not fear-based
- Dark navy + blue + green accents

COLORS

Primary:
#0F172A

Secondary:
#2563EB

Accent:
#10B981

Background:
#F8FAFC

HERO SECTION

Headline:

One Tap. Instant Help.

Subheadline:

A personal safety device designed to instantly alert trusted contacts, share your location, and help you get assistance faster during emergencies.

Badge:

Launching Soon in Nigeria 🇳🇬

CTA Buttons:

Primary:
Join Early Access

Secondary:
Learn More

Trust line:

Built for Students • Women • Families • Travelers • Business Owners

PROBLEM SECTION

Headline:

Personal Safety Shouldn't Depend on Luck

Copy:

Whether you're commuting home, travelling for business, sending a child to school, or caring for elderly family members, getting help quickly can make a critical difference.

SafeTap helps you stay connected to the people who matter most when emergencies happen.

HOW IT WORKS

Step 1:
Press SOS

Step 2:
Emergency Alert Sent

Step 3:
Location Shared

Step 4:
Help Arrives Faster

PRODUCT COMPARISON SECTION

Display both plans side-by-side.

Highlight Guardian as:

"Most Advanced Protection"

WHY CHOOSE SAFETAP

Cards:

- One-Tap Emergency Activation
- Fast Location Sharing
- Easy To Use
- Family Safety Protection
- Lightweight & Portable
- Built For Nigeria

SOCIAL PROOF SECTION

Placeholder testimonials.

Use dummy data but structure component for future use.

WAITLIST FORM

Fields:

Full Name
Phone Number
Email Address
City
Occupation

Question 1:
Who is this for?

Options:

- Myself
- My Child
- My Wife
- My Husband
- My Parent
- My Employees
- Other

Question 2:
Which package interests you most?

Options:

- SafeTap Essential (₦30,000)
- SafeTap Guardian (₦70,000)

Question 3:
How likely are you to buy within 30 days of launch?

Options:

- Very likely
- Somewhat likely
- Just exploring

Question 4:
What concerns you most?

Options:

- Personal safety
- Kidnapping
- Child safety
- Elderly safety
- Business travel
- General emergencies

Question 5:
Would you like a product demo?

Options:

- Yes
- No

Submit Button:

Join Early Access

SUCCESS SCREEN

Thank you for joining.

Display:

You are now on the SafeTap early access list.

Optional CTA:

Chat on WhatsApp

TRACKING REQUIREMENTS

Track all events.

page_view

hero_cta_click

learn_more_click

package_selected

waitlist_form_started

waitlist_form_submitted

demo_requested

whatsapp_clicked

Store every event in Supabase.

ANALYTICS DASHBOARD

Create admin page.

Display:

Total visitors
Total leads
Conversion rate
Essential interest %
Guardian interest %
Top cities
Top occupations
Demo requests
Purchase intent distribution

SUPABASE TABLES

Table: leads

id uuid primary key
created_at timestamp
full_name text
phone text
email text
city text
occupation text
buyer_type text
package_interest text
purchase_intent text
primary_concern text
wants_demo boolean

Table: analytics_events

id uuid primary key
created_at timestamp
session_id text
event_name text
metadata jsonb

SEO

Title:

SafeTap Nigeria | Personal Safety & Emergency Alert Device

Meta Description:

SafeTap helps you alert trusted contacts, share your location, and get assistance faster during emergencies.

MOBILE REQUIREMENTS

- Sticky CTA button
- Mobile navigation drawer
- Large touch targets
- Fast form completion

DELIVERABLES

Generate:

- Vue components
- Tailwind styling
- Supabase integration
- Event tracking composables
- Admin analytics page
- Environment variable setup
- Production folder structure
- Reusable component architecture

The code should be production-ready and scalable.

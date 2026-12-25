# Mehul Enterprises Showcase

# PREMIUM SINGLE-PAGE WEBSITE DEVELOPMENT PROMPT — MEHUL ENTERPRISES, SOLAN

Act as a world-class UI/UX designer, senior React developer, branding specialist, and conversion-focused website designer.

Build a stunning, premium, modern, fully responsive SINGLE-PAGE BUSINESS WEBSITE for **MEHUL ENTERPRISES**, an established timber, plywood, laminates, doors, and building materials supplier in Solan, Himachal Pradesh.

The purpose of this website is to create a high-quality DEMO that impresses the business owner and demonstrates how professionally their existing business can be represented online.

The website must look like a premium, established building-materials brand — not a cheap local shop template.

---

# 1. BUSINESS INFORMATION

Business Name: Mehul Enterprises

Hindi Name: मेहुल उद्यम

Business Category: Lumber Store / Timber & Plywood Supplier

Established: 1994

Google Rating: 2.6/5 (19 Google reviews)

Primary Location:
The Mall, near Sainik Rest House and DC Office,
Solan, Himachal Pradesh 173212, India.

Primary Phone: +91 98160 77794

Secondary Contact: +91 82196 00986

Business Hours:
- Monday – Saturday: 9:00 AM – 8:00 PM
- Sunday: 9:00 AM – 2:00 PM

Additional Showroom:
Tiles and sanitary showroom near PNB Bank, Bypass Chowk (NH-5 / Kathed), Solan.

Website Features:
- Product enquiries
- WhatsApp contact
- Direct phone calls
- Google Maps location
- Product category showcase
- Product gallery
- Business introduction
- Customer testimonials
- Store information

IMPORTANT: Do not invent certifications, awards, warranties, partnerships, or customer testimonials. Clearly distinguish actual business information from demo content.

---

# 2. STRICT IMAGE REQUIREMENTS — READ CAREFULLY

THIS IS AN EXTREMELY IMPORTANT REQUIREMENT.

**DO NOT USE JSON IMAGES.**

**DO NOT CREATE ANY JSON IMAGE FILE.**

**DO NOT USE image.json.**

**DO NOT USE gallery.json.**

**DO NOT USE images.json.**

**DO NOT CREATE AN IMAGE ARRAY IN JSON.**

**DO NOT CONVERT MY PROVIDED IMAGES INTO JSON.**

**DO NOT USE DYNAMIC JSON IMAGE MAPPING.**

**DO NOT USE UNSPLASH.**

**DO NOT USE PEXELS.**

**DO NOT USE RANDOM EXTERNAL IMAGE URLS.**

**DO NOT USE PLACEHOLDER IMAGES.**

I WILL PROVIDE THE ACTUAL BUSINESS AND PRODUCT IMAGES.

You MUST use my provided images directly from the project's `/src/assets/` directory.

Use direct image imports inside React components.

Example:

```jsx
import heroImage from "./assets/mehul-hero.png";
import timberImage from "./assets/timber.png";
import plywoodImage from "./assets/plywood.png";
import laminateImage from "./assets/laminates.png";
import doorsImage from "./assets/doors.png";
```

Then use:

```jsx
<img src={heroImage} alt="Mehul Enterprises timber collection" />
```

IMPORTANT:
- Keep PNG images as PNG.
- Keep JPG images as JPG.
- Keep JPEG images as JPEG.
- Do not convert image formats.
- Do not convert images into JSON.
- Do not generate an image manifest.
- Do not create a dynamic image-loading system.
- Do not use `require()` for image discovery.
- Do not use `import.meta.glob()` for images.
- Do not use JSON-based image galleries.

Every image must be explicitly imported and used directly.

If some images are not provided yet, create the layout with clean temporary CSS backgrounds or neutral placeholders that can later be replaced with my imported assets. Never use random external images.

**MY PROVIDED IMAGES MUST BE USED DIRECTLY THROUGH IMPORTS. THIS REQUIREMENT IS NON-NEGOTIABLE.**

---

# 3. TECHNOLOGY STACK

Build using:

- React.js
- Vite
- JavaScript
- Modern CSS
- Lucide React icons
- React components
- CSS animations and transitions

Use a clean component structure.

Do not unnecessarily overcomplicate the project.

The final website must be lightweight, fast-loading, SEO-friendly, and ready for Vercel deployment.

---

# 4. BRANDING AND DESIGN DIRECTION

Create a premium architectural materials and interior-building brand identity.

Design Inspiration:
- Premium timber showrooms
- Luxury interior design studios
- Modern architectural material suppliers
- High-end furniture and wood brands

Suggested Colour Palette:

- Deep Forest Green: #183B32
- Dark Charcoal: #202522
- Warm Cream: #F7F4ED
- Natural Wood: #B47B48
- Soft Beige: #E8DDCB
- White: #FFFFFF

Typography:
- Elegant serif font for large headings.
- Modern sans-serif for body text.
- Strong typography hierarchy.
- Premium spacing and alignment.

The design must feel sophisticated, warm, trustworthy, and professional.

Avoid:
- Cheap-looking gradients.
- Excessive rounded cards.
- Overused glassmorphism.
- Too many random animations.
- Generic AI-generated website layouts.
- Excessively empty sections.

Use a beautiful combination of natural wood textures, architectural photography, elegant typography, and modern layouts.

---

# 5. WEBSITE STRUCTURE — SINGLE PAGE WITH RICH CONTENT

Create a long, detailed single-page website with all the following sections.

## SECTION 01 — PREMIUM NAVBAR

Create a sticky, elegant navigation bar.

Left:
MEHUL ENTERPRISES logo/wordmark.

Subtitle:
Timber | Plywood | Laminates | Doors

Navigation:
- Home
- About Us
- Products
- Our Showroom
- Why Choose Us
- Contact

Right:
- Call Now button
- WhatsApp icon/button

Navbar behaviour:
- Transparent over the hero initially.
- Changes to a solid background when scrolling.
- Smooth scrolling to sections.
- Responsive mobile hamburger menu.

## SECTION 02 — FULL-WIDTH PREMIUM HERO

Create a visually stunning hero section.

Use a large, beautiful timber/wood showroom or premium natural wood image from my imported assets.

Layout:
- Full-width image background.
- Dark elegant overlay.
- Large premium typography.
- Beautiful CTA buttons.
- Small business establishment badge.

Hero content:

ESTABLISHED IN 1994

Building Better Spaces With Quality Materials.

Your Trusted Destination for Timber, Plywood, Laminates & Interior Materials in Solan.

Discover quality wood, premium plywood, beautiful laminates, doors, and essential furniture fittings — all under one roof.

Buttons:
- EXPLORE OUR PRODUCTS
- CALL OUR STORE

Small trust indicators:
- Serving Since 1994
- Wide Product Selection
- Local Solan Showroom

Add subtle entrance animations and beautiful typography.

## SECTION 03 — INTRODUCTION / ABOUT MEHUL ENTERPRISES

Design a premium split-layout section.

Left:
Large showroom/product image.

Right:
Heading:

A Trusted Name in Timber & Building Materials Since 1994.

Description:

Mehul Enterprises is an established timber, plywood, and building materials store located on The Mall in Solan, Himachal Pradesh.

Since 1994, the business has been serving customers looking for timber, plywood, laminates, doors, wooden flooring, and furniture hardware.

Whether you are planning a home renovation, designing furniture, or sourcing materials for a construction project, explore a range of products suitable for different requirements.

Include:
- Established in 1994
- Located in the heart of Solan
- Multiple material categories
- Product enquiry support

Add an elegant decorative year badge: 1994.

## SECTION 04 — PRODUCTS AND COLLECTIONS

THIS IS ONE OF THE MOST IMPORTANT SECTIONS.

Build a visually rich product showcase with large images, premium cards, category labels, descriptions, and enquiry buttons.

Display these categories:

1. NATURAL TIMBER & WOOD

Products:
- Pine Wood
- Teak Wood
- Meranti Wood
- Sheesham Wood
- Rubber Wood

Description:
Explore different timber varieties for furniture, interior applications, and construction requirements.

2. PLYWOOD & BOARDS

Products:
- Commercial Plywood
- Marine Plywood
- BWP / BWR Plywood
- Hardwood Plywood
- Bamboo Plywood
- MDF Boards
- Block Boards

3. PREMIUM LAMINATES & VENEERS

Products:
- Decorative Laminates
- Sunmica Sheets
- Natural Veneers
- Interior Finish Sheets

4. DOORS & DOOR SOLUTIONS

Products:
- Flush Doors
- Wooden Wire-Mesh Doors
- Fibre Doors

5. WOODEN FLOORING

Showcase wooden flooring solutions and finishes.

6. HARDWARE & FURNITURE FITTINGS

Products:
- Cabinet Handles
- Door Handles
- Hinges
- Locks
- Furniture Hardware
- Door Fittings

Design:
- Beautiful image cards.
- Large image areas.
- Product names.
- Short descriptions.
- Elegant hover zoom.
- Subtle shadows.
- Enquire on WhatsApp buttons.

Use imported images individually.

Do not use JSON image data.

## SECTION 05 — FEATURED BRANDS

Create an elegant brand showcase.

Brands mentioned in available business information:

- CenturyPly
- Merino
- Mayur

Display brand names in a sophisticated logo-style typography layout.

IMPORTANT:
Do not invent official brand partnerships or dealership claims. Present these as brands associated with the available product information, subject to in-store availability.

## SECTION 06 — WHY CHOOSE MEHUL ENTERPRISES

Create a beautiful premium section with an architectural background or product imagery.

Heading:

Why Customers Explore Mehul Enterprises

Show four to six feature cards:

01 — EXPERIENCE SINCE 1994
An established local business with a long presence in Solan.

02 — MULTIPLE PRODUCT CATEGORIES
Timber, plywood, laminates, doors, flooring, and fittings.

03 — MATERIAL GUIDANCE
Assistance in exploring suitable materials for different project requirements.

04 — CONVENIENT LOCATION
Located on The Mall in Solan.

05 — DELIVERY ENQUIRIES
Customers can enquire about product delivery availability.

06 — EASY COMMUNICATION
Connect through phone or WhatsApp for product enquiries.

Use modern line icons and attractive layouts.

## SECTION 07 — PROJECT INSPIRATION / APPLICATIONS

Create an editorial-style visual section showing where these products can be used.

Include:
- Modern Home Interiors
- Custom Furniture
- Modular Kitchens
- Bedroom Wardrobes
- Office Interiors
- Wooden Doors
- Flooring Applications

Use my provided product images wherever suitable.

Heading:

Materials That Help Bring Your Ideas to Life.

Include an attractive image collage with different image sizes.

## SECTION 08 — SHOWROOM EXPERIENCE

Create a full-width premium showroom section.

Heading:

Visit Our Showroom in Solan.

Description:

Explore timber, plywood, laminates, doors, and building material options at Mehul Enterprises, located on The Mall, Solan.

Show:
- Main showroom location.
- Secondary tiles and sanitary showroom location.
- Phone numbers.
- Business hours.

Add an elegant image gallery using directly imported images.

## SECTION 09 — CUSTOMER FEEDBACK

Create a clean, honest customer feedback section.

Display the available rating accurately:

Google Rating: 2.6 / 5
19 Google Reviews

Justdial Rating: 2.8 / 5

IMPORTANT:
Do not fabricate individual customer reviews, names, or quotes.

Instead, create a transparent customer feedback area with:
- Google review rating.
- Number of reviews.
- A button to view Google reviews.
- An invitation for customers to share their experience.

Use a professional design without exaggerating the business reputation.

## SECTION 10 — LOCATION & GOOGLE MAPS

Heading:

Find Us in Solan.

Main Address:

Mehul Enterprises,
The Mall, near Sainik Rest House and DC Office,
Solan, Himachal Pradesh 173212, India.

Phone:
+91 98160 77794

Secondary Branch:
Tiles & Sanitary Showroom,
Near PNB Bank, Bypass Chowk (NH-5 / Kathed), Solan.

Embed the following Google Maps iframe for the main showroom:

```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.243190340511!2d77.09614781120713!3d30.907825874393442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f86b5b3ca72cb%3A0x6fb297c5cb874d93!2sMehul%20Enterprises!5e0!3m2!1sen!2sin!4v1798186489532!5m2!1sen!2sin"
  width="100%"
  height="420"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin">
</iframe>
```

Add:
- Get Directions button.
- Call Store button.
- WhatsApp enquiry button.

## SECTION 11 — BUSINESS HOURS

Create a premium opening-hours card.

Monday: 9:00 AM – 8:00 PM
Tuesday: 9:00 AM – 8:00 PM
Wednesday: 9:00 AM – 8:00 PM
Thursday: 9:00 AM – 8:00 PM
Friday: 9:00 AM – 8:00 PM
Saturday: 9:00 AM – 8:00 PM
Sunday: 9:00 AM – 2:00 PM

Add a note:
Please contact the store to confirm product availability before visiting.

## SECTION 12 — LARGE CTA SECTION

Create a visually impressive CTA with a premium dark-green background and beautiful timber imagery.

Heading:

Planning Your Next Project?

Find the Right Materials at Mehul Enterprises.

Description:

From timber and plywood to laminates, doors, and furniture fittings, get in touch with our store to explore available options.

Buttons:
- CALL +91 98160 77794
- CHAT ON WHATSAPP

## SECTION 13 — PREMIUM FOOTER

Include:

MEHUL ENTERPRISES

Timber | Plywood | Laminates | Doors | Building Materials

Quick Links:
- Home
- About
- Products
- Showroom
- Contact

Product Categories:
- Timber & Wood
- Plywood & Boards
- Laminates
- Doors
- Wooden Flooring
- Hardware & Fittings

Contact:
The Mall, Solan, Himachal Pradesh 173212.

Phone:
+91 98160 77794

Established:
1994

Copyright:
© 2026 Mehul Enterprises. All Rights Reserved.

Website Demo Design.

---

# 6. FUNCTIONAL REQUIREMENTS

Everything must actually work.

Implement:

1. Sticky navbar.
2. Smooth scrolling.
3. Responsive mobile navigation.
4. Functional telephone links using `tel:+919816077794`.
5. WhatsApp enquiry links using `https://wa.me/919816077794`.
6. Product-specific WhatsApp enquiry messages.
7. Google Maps embedded location.
8. Google Maps directions link.
9. Working navigation links.
10. Attractive hover effects.
11. Scroll animations.
12. Responsive product grids.
13. Mobile floating Call and WhatsApp buttons.

WhatsApp messages should be product-specific.

Example:

"Hello Mehul Enterprises, I am interested in your plywood products. Please share the available options and prices."

Use appropriate product-specific messages for each category.

---

# 7. UI/UX QUALITY REQUIREMENTS

The website must feel like a professionally designed commercial website.

Pay special attention to:

- Beautiful visual hierarchy.
- Consistent spacing.
- High-quality typography.
- Image proportions.
- Elegant section transitions.
- Premium buttons.
- Attractive card layouts.
- Proper mobile spacing.
- Responsive image behaviour.
- Smooth but lightweight animations.
- Consistent brand colours.

Do not make every section look identical.

Use a combination of:
- Full-width image sections.
- Split image/text layouts.
- Editorial product grids.
- Dark-background sections.
- Light-background sections.
- Asymmetric image galleries.
- Large typography sections.

The first screen must create an excellent impression.

The entire page should look visually impressive from top to bottom.

---

# 8. SEO REQUIREMENTS

Implement:

Page Title:
Mehul Enterprises | Timber, Plywood & Laminates Store in Solan

Meta Description:
Explore timber, plywood, laminates, wooden doors, flooring, and furniture fittings at Mehul Enterprises, established in 1994 on The Mall, Solan, Himachal Pradesh.

Include:
- Semantic HTML.
- Proper H1, H2, H3 structure.
- Image alt attributes.
- Local business contact information.
- LocalBusiness schema using only verified business information.
- Open Graph metadata.
- Favicon.
- Fast-loading assets.

Do not create fake business details or fake ratings.

---

# 9. FINAL DEVELOPMENT INSTRUCTIONS

Build the COMPLETE WEBSITE, not just a design concept.

Do not skip any section.

Do not create a short landing page with only 4–5 sections.

The website should contain substantial, useful content and look like a premium established business website.

Use React components for maintainability.

Use the actual images I provide through direct imports from `/src/assets/`.

**FINAL IMAGE RULE — NON-NEGOTIABLE:**

NO JSON IMAGES.
NO image.json.
NO gallery.json.
NO images.json.
NO JSON IMAGE ARRAYS.
NO DYNAMIC JSON IMAGE MAPPING.
NO UNSPLASH.
NO PEXELS.
NO RANDOM EXTERNAL IMAGE URLS.
NO CONVERSION OF MY PROVIDED IMAGES INTO JSON.

IMPORT MY PROVIDED PNG/JPG/JPEG IMAGES DIRECTLY INTO REACT COMPONENTS.

Keep their original formats.

Make sure the project runs correctly with:

```bash
npm install
npm run dev
npm run build
```

Final deployment target: Vercel.

Deliver a polished, fully functional, visually stunning, premium single-page website for MEHUL ENTERPRISES.

The final result should be impressive enough to present directly to the business owner as a professional website demo.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/756e4cd1-7212-466c-8578-b8c462f11a17).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

# Content Management Guide

## Overview
All static content for the Physiatrix Physiotherapy website is centralized in `/js/content.js`. This makes it easy to update text, contact information, and other content without touching the HTML or CSS files.

## How to Update Content

### 1. Edit Contact Information
To update phone numbers, address, or social media links:

```javascript
site: {
    name: "Physiatrix Physiotherapy",
    phone: "083696 68284",              // Display format
    phoneFormatted: "08369668284",      // For tel: links
    whatsapp: "+918369668284",          // WhatsApp number
    address: "Your address here",
    socialLinks: {
        whatsapp: "https://wa.me/+918369668284",
        instagram: "https://instagram.com/yourhandle",
        googleMaps: "https://maps.google.com/..."
    }
}
```

### 2. Update Hero Section
Edit the main banner text:

```javascript
hero: {
    label: "EXPERT CARE",
    title: {
        main: "Your Journey to ",
        highlight: "Pain-Free Living",  // This part is styled differently
        end: " Starts Here"
    },
    description: "Your description here..."
}
```

### 3. Modify About Section
Update clinic information and statistics:

```javascript
about: {
    paragraphs: [
        "First paragraph...",
        "Second paragraph...",
        "Third paragraph..."
    ],
    stats: [
        { value: "500+", label: "Happy Patients" },
        { value: "10+", label: "Years in Profession" },
        // Add or remove stats as needed
    ]
}
```

### 4. Update Team Information
Edit doctor profiles:

```javascript
doctors: {
    team: [
        {
            name: "Dr. Sangna Sheth",
            qualification: "MPT, MIAP",
            specialty: "Founder & Lead Physiotherapist",
            description: "Doctor's bio...",
            image: "images/dr-sangna.jpg"
        }
        // Add more doctors as needed
    ]
}
```

### 5. Modify Services
Add, remove, or edit services with images:

```javascript
services: {
    list: [
        {
            image: "images/post-operative.jpg",     // Service image path
            title: "Post-Operative Recovery",
            subtitle: "Specialized Care",           // Short tagline
            description: "Service description..."   // Full description
        }
        // Add more services
    ]
}
```

**Service Images:** Place service images (250px height recommended) in the `/images/` folder. Supported formats: JPG, PNG.

### 6. Update FAQ
Edit frequently asked questions:

```javascript
faq: {
    questions: [
        {
            question: "What conditions do you treat?",
            answer: "Detailed answer here..."
        }
        // Add more Q&A pairs
    ]
}
```

### 7. Pricing Plans
Pricing plans are defined in the `pricingData` array in `/js/script.js`:

```javascript
const pricingData = [
    {
        name: 'Basic',
        price: '₹800',
        sessions: '1 Session',
        description: 'Perfect for trying our services',
        popular: false,
        consultation: false,
        features: [
            'Feature 1',
            'Feature 2'
        ]
    }
];
```

## Important Notes

1. **Save Changes**: After editing `content.js`, save the file and refresh your browser to see changes.

2. **HTML Escaping**: When adding content with special characters, use HTML entities:
   - `&` → `&amp;`
   - `<` → `&lt;`
   - `>` → `&gt;`
   - `"` → `&quot;`

3. **Strong/Bold Text**: Use `<strong>` tags for bold text:
   ```javascript
   "Our clinic has <strong>10+ years</strong> of experience"
   ```

4. **Line Breaks**: Use HTML `<br>` tag for line breaks:
   ```javascript
   "Line 1<br>Line 2"
   ```

5. **Icons**: Use Font Awesome icon classes. Find more at: https://fontawesome.com/icons
   ```javascript
   icon: "fa-heart"  // Heart icon
   icon: "fa-phone"  // Phone icon
   ```

6. **Images**: Place images in the `/images/` folder and reference them:
   ```javascript
   image: "images/your-image.jpg"
   ```

## Quick Reference

| Section | Location in content.js | Common Updates |
|---------|------------------------|----------------|
| Contact Info | `site` | Phone, address, social links |
| Hero Banner | `hero` | Main headline, description |
| About Us | `about` | Clinic info, mission, stats |
| Team | `doctors.team` | Doctor profiles |
| Services | `services.list` | Service offerings |
| FAQ | `faq.questions` | Questions and answers |
| Footer | `footer` | Links, copyright |

## Need Help?

If you're unsure about making changes:
1. Make a backup copy of `content.js` before editing
2. Test changes locally before deploying
3. Use the browser console (F12) to check for JavaScript errors

## File Structure
```
/js/
  ├── content.js    ← Edit this for all text content
  ├── script.js     ← Edit this for pricing and functionality
/images/
  └── *.jpg         ← Replace images here
```

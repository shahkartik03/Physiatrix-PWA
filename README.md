# Physeo - Physiotherapy Website

A modern, responsive physiotherapy and rehabilitation center website designed to showcase services, facilitate appointments, and provide information to patients.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean and professional design with smooth animations
- **Service Showcase**: Multiple sections highlighting various physiotherapy services
- **Pricing Plans**: Dynamic pricing tables with yearly/monthly toggle
- **Contact Information**: Easy-to-find contact details and working hours
- **Newsletter Integration**: Email subscription functionality
- **Social Media Links**: Connected to major social platforms
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Enhanced user experience with smooth page transitions

## Project Structure

```
physeo-website/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   └── script.js      # JavaScript functionality
├── images/            # Image assets folder
│   ├── hero-image.jpg
│   ├── hand-therapy.jpg
│   ├── shoulder-therapy.jpg
│   ├── pain-relief.jpg
│   ├── neck-wellness.jpg
│   ├── nerve-relief.jpg
│   ├── strength-rebuild.jpg
│   ├── advanced-therapy.jpg
│   ├── manual-therapy.jpg
│   ├── strength-recovery.jpg
│   ├── back-pain.jpg
│   ├── process-1.jpg
│   ├── process-2.jpg
│   ├── contact-image.jpg
│   ├── newsletter.jpg
│   └── gallery-1.jpg to gallery-6.jpg
│
└── README.md          # This file
```

## Sections

1. **Top Bar**: Contact information and social media links
2. **Navigation**: Sticky navigation with smooth scroll
3. **Hero Section**: Main banner with call-to-action
4. **Info Cards**: Service highlights
5. **Services Grid**: 6 main therapy services
6. **Detailed Services**: In-depth service descriptions
7. **Process Section**: Treatment approach and values
8. **Testimonials**: Client video showcase
9. **Pricing**: Flexible pricing plans
10. **Contact**: Contact information and hours
11. **Newsletter**: Email subscription
12. **Instagram Gallery**: Image showcase
13. **Footer**: Links, services, and additional information

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (Vanilla)**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Poppins and Playfair Display

## Getting Started

1. **Download/Clone** the project files
2. **Add Images**: Place your images in the `images/` folder with the following names:
   - hero-image.jpg
   - hand-therapy.jpg, shoulder-therapy.jpg, pain-relief.jpg
   - neck-wellness.jpg, nerve-relief.jpg, strength-rebuild.jpg
   - advanced-therapy.jpg, manual-therapy.jpg
   - strength-recovery.jpg, back-pain.jpg
   - process-1.jpg, process-2.jpg
   - contact-image.jpg, newsletter.jpg
   - gallery-1.jpg through gallery-6.jpg

3. **Open** `index.html` in your web browser
4. **Customize** the content:
   - Update text, contact information, and links
   - Replace placeholder content with your own
   - Modify colors in CSS (see variables in `:root`)

## Customization

### Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #1a5f7a;
    --secondary-color: #57c5b6;
    --accent-color: #159895;
    --dark-color: #0a2647;
    --light-color: #f6f6f6;
}
```

### Contact Information
Update in `index.html`:
- Email addresses
- Phone numbers
- Physical address
- Working hours
- Social media links

### Services
Modify service cards and descriptions in the HTML file to match your actual offerings.

### Pricing
Edit the pricing data in `script.js` in the `pricingData` object.

## Image Requirements

For best results, use images with these specifications:
- **Hero Image**: 1200x800px (landscape)
- **Service Cards**: 600x400px (landscape)
- **Gallery**: 600x600px (square)
- **Process Images**: 800x600px (landscape)
- **Format**: JPG or PNG
- **Optimization**: Compress images for web to improve loading speed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

Consider adding:
- Online appointment booking system
- Patient portal integration
- Blog section for health tips
- Before/after gallery
- Video testimonials
- Live chat support
- Multi-language support
- Accessibility improvements (WCAG compliance)

## Brand Customization Notes

To customize for your specific doctor/clinic:

1. Replace "Physeo Site" with your clinic name
2. Update all contact information
3. Add your logo (replace text logo in navigation)
4. Update color scheme to match your brand
5. Replace all images with your own
6. Modify service descriptions to match your expertise
7. Update pricing based on your actual plans
8. Add your clinic's story in About section
9. Include your team members with photos
10. Add your certifications and credentials

## License

This is a template website. Feel free to customize and use it for your physiotherapy practice.

## Support

For questions or support with customization, refer to the code comments in each file.

---

**Note**: This website is a template based on modern physiotherapy clinic design. All content should be replaced with actual clinic information before going live.

# Pero's Web Dev — Portfolio Website
**Author:** Peter Badu  
**Contact:** peterbadu971@gmail.com | +971 50 877 0385  
**Version:** 1.0

---

## Project Structure

```
Perogit -webdev/
├── index.html          ← Main HTML page (all sections)
├── css/
│   └── style.css       ← All styles, colours, layout, responsive
├── js/
│   └── main.js         ← Navigation, form validation, animations
├── images/             ← Add your project screenshots here
│   └── (empty — add your own)
└── README.md           ← This file
```

---

## How to Edit Common Things

### Change your contact details
Open `index.html` and search for:
- `peterbadu971@gmail.com` → replace with your email
- `+971508770385` → replace with your phone number (appears 3 times)

### Change prices
Open `index.html` and find the `<section id="services">` block.
Update the `<span>` inside each `.service-from` paragraph.

### Add real project screenshots
1. Add your image file (JPG or PNG) to the `images/` folder.
2. Open `index.html`, find the `.port-item` div you want to update.
3. Replace its content with:
```html
<img src="images/your-image.jpg" alt="Project Name – Industry" />
<div class="port-overlay">
  <p class="port-title">Project Name</p>
  <p class="port-industry">Salon / Barbershop</p>
</div>
```
4. In `css/style.css`, uncomment the `.port-item img` block (lines marked with "when you add real images").

### Add/edit testimonials
Find the `<section id="testimonials">` block in `index.html`.
Copy and paste a full `.testi-card` block and update:
- The quote text inside `.testi-text`
- The initials inside `.testi-avatar` (2 letters)
- The name inside `.testi-name`
- The role inside `.testi-role`

### Change the colour scheme
Open `css/style.css` and edit the `:root` block at the top.
The main gold colour is `--gold: #C9A84C`. Change this to any hex colour.

---

## Making the Contact Form Send Emails

Currently the form shows a success message but doesn't actually send.

### Option A — Formspree (Recommended, Free)
1. Go to [formspree.io](https://formspree.io) and sign up free
2. Create a new form
3. Copy your form ID (looks like `xpwzabcd`)
4. In `index.html`, change:
   ```html
   <form id="contactForm" novalidate>
   ```
   to:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
5. In `js/main.js`, remove the line `e.preventDefault();` from the form submit handler
6. Done — emails will arrive in your Formspree dashboard and forward to your email

### Option B — EmailJS (No backend, free tier)
See the comment in `js/main.js` under section 5 for step-by-step instructions.

---

## Deployment Options

### Option 1 — Netlify (Free, Recommended)
1. Go to [netlify.com](https://netlify.com) and sign up free
2. Drag and drop your entire `badus-webdev/` folder onto their dashboard
3. Your site goes live instantly with a free URL like `your-site.netlify.app`
4. Connect a custom domain (like `baduwebdev.com`) in their settings

### Option 2 — GitHub Pages (Free)
1. Create a free account at [github.com](https://github.com)
2. Create a new repository named `badus-webdev`
3. Upload all files
4. Go to Settings → Pages → Source: main branch
5. Your site goes live at `yourusername.github.io/badus-webdev`

### Option 3 — Shared Hosting (Hostinger, GoDaddy, etc.)
1. Buy a hosting plan and domain name
2. Log into your cPanel or file manager
3. Upload all files to the `public_html` folder
4. Your site is live at your domain

---

## SEO Tips
- Open `index.html` and update the `<meta name="description">` tag with your exact services
- Add your Google Business Profile link somewhere visible
- Once you have real projects, add descriptive `alt` text to all images
- Consider adding a `sitemap.xml` once you go live

---

## Need Help?
If you get stuck on any of the above, message Peter via WhatsApp: +971 50 877 0385

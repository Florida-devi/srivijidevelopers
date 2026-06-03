# Sri Viji Developers - Premium Real Estate Website

A premium, modern, and highly responsive real estate landing page built for **Sri Viji Developers** using a luxury White & Blue theme. 

## Features
- **Luxury White & Blue Theme**: Complements the brand logo with deep navy blue accents, sky blue highlights, and a clean minimalist design.
- **Glassmorphism**: Elegant glass cards with backdrop blur effects and thin borders used throughout the layout.
- **Parallax Hero Section**: Parallax scroll background effect with smooth blurred navbar integration.
- **Interactive Project Modals**: Click "View Details" on any project to open a custom, animated luxury modal. Features a built-in image slider/carousel, details, amenities, connectivity, and direct WhatsApp links.
- **Interactive Contact Form**: Complete validation with visual success notifications and immediate WhatsApp redirect options.
- **Mobile & Desktop Responsiveness**: Custom responsive grid structures optimized for viewports from 320px mobile screens up to large laptop viewports.
- **Floating Actions**: Pulsing floating WhatsApp button for instant customer connection.
- **Section Reveal Animations**: Smooth scroll-triggered fade-in animations.

---

## File Structure
- `index.html` - The core website layout containing all sections and modals.
- `styles.css` - Custom styling rules, color tokens, animations, and responsive overrides.
- `app.js` - Script handling navigation state, scroll-reveal triggers, form validation, and slide controls.
- `Images/` - Directory containing the assets:
  - `NavbarImage.jpg` (Main brand logo)
  - `TitleImage.jpg` (Website favicon icon)
  - `BackgroundImage.jpg` (Hero background image)
  - `Project1_Image1.jpg` to `Project1_Image6.jpg` (Vistara Green City gallery)
  - `Project2_Image1.jpg` to `Project2_Image7.jpg` (Amrutha Enclave gallery)
  - `Project3_Image1.jpg` to `Project3_Image5.jpg` (AVS Royal Encasa gallery)

---

## How to Run Locally

### Option 1: Direct File Opening
Double-click `index.html` or drag it into any modern web browser (Chrome, Safari, Edge, Firefox).

### Option 2: Live Server (Recommended)
If you are using VS Code, you can run a local server:
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Click the **Go Live** button in the bottom right corner of the window.

Alternatively, if you have Python installed, open your terminal in the project directory and run:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

---

## Replacing Team Member Images

Currently, the team member cards show premium SVG/CSS initials placeholders (e.g. `SK`, `V`, `P`). When you have the actual employee headshot files:

1. Save the image files (preferably square crop, e.g. `400x400` pixels) in the `Images/` directory:
   - Founder: `Images/founder.jpg`
   - Vino: `Images/vino.jpg`
   - Prithika: `Images/prithika.jpg`
   - Santhosh: `Images/santhosh_tl.jpg`
   - Karthick: `Images/karthick.jpg`

2. Open `index.html` and find the `<section id="team">` section.
3. In each `<div class="team-avatar-wrapper">`, replace:
   ```html
   <div class="team-avatar">SK</div>
   ```
   with an `<img>` tag pointing to your image file:
   ```html
   <img src="Images/founder.jpg" alt="Santhosh Kumar Muruga Rajendran" class="team-avatar">
   ```
4. Save the file. The CSS styles will automatically apply the luxury border, circular cropping, hover transitions, and blue glow outline.

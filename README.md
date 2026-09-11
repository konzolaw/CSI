# Comrade Support Initiative (CSI) Website

A modern, responsive website for the Comrade Support Initiative at Jomo Kenyatta University of Agriculture and Technology (JKUAT). This platform serves as a digital hub for mutual aid, community support, and student empowerment.

## About CSI

The Comrade Support Initiative is a student-led mutual aid organization at JKUAT that embodies the spirit of Ubuntu and Harambee. We believe that no student should struggle alone, and through collective action, we create a supportive community where everyone can thrive.

## Website Features

### 🏠 **Homepage**
- Hero section with mobile-responsive design
- Our mission and vision statements
- Impact statistics and community highlights
- Call-to-action sections for engagement

### ℹ️ **About Page**
- Comprehensive organization information
- Our core principles and operating framework
- 5-year vision timeline
- Community partners section

### 🛠️ **Services Page**
- Detailed service offerings for students
- Sustainability model explanation
- Partnership benefits and opportunities
- Enhanced interactive elements

### 📖 **Success Stories**
- "Coming soon" page with preview cards
- Categories: Student Success, Community Impact, Partnership Wins
- Inspiring call-to-action for community participation

### 💝 **Donate Page**
- Multiple donation methods (M-Pesa, Bank Transfer, Crowdfunding)
- Impact areas showing donation usage
- Suggested donation amounts
- Secure payment information

### 📞 **Contact Page**
- Comprehensive contact form with urgency levels
- JKUAT campus location and address
- Multiple contact methods
- Quick action buttons for common inquiries

## Technology Stack

This project is built with modern web technologies:

- **Framework**: [Next.js 15.5.3](https://nextjs.org) with App Router
- **Language**: TypeScript for type safety
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) for responsive design
- **Animations**: [Framer Motion](https://framer.com/motion) for smooth interactions
- **Icons**: [Lucide React](https://lucide.dev) for consistent iconography
- **Font**: Geist font family optimized by Vercel

## Design Features

- **Glassmorphism Effects**: Modern backdrop-blur and transparency effects
- **Gradient Color Scheme**: Orange to red gradients throughout
- **Enhanced Hover Effects**: Scale and translate animations
- **Responsive Design**: Mobile-first approach with consistent spacing
- **Accessibility**: High contrast text and keyboard navigation support

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page with form
│   ├── donate/            # Donation page
│   ├── services/          # Services page
│   ├── success-stories/   # Success stories page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header
│   └── Footer.tsx         # Site footer
public/                    # Static assets
├── bg.png                 # Background images
├── csi_logo.png          # CSI logo
├── hero_bg.jpg           # Hero section backgrounds
└── ...                    # Other images
```

## Key Components

### Header Navigation
- Responsive navigation with mobile menu
- Active page highlighting
- "Get Involved" CTA button linking to donate page

### Footer
- Contact information and social links
- Quick navigation links
- Consistent branding

## Development Notes

- Uses consistent margin system: `px-4 sm:px-6 md:px-10 lg:px-40`
- Enhanced hover effects: `hover:scale-105 hover:-translate-y-2`
- Color scheme: Orange/red gradients (`from-red-500 to-orange-500`)
- Typography: Dark text (`text-gray-900`) for accessibility

## Contributing

This website represents the digital presence of CSI at JKUAT. For updates or contributions:

1. Maintain the established design patterns
2. Ensure all text has proper contrast for accessibility
3. Test responsive design across devices
4. Follow the component structure and naming conventions

## Contact

For technical issues or content updates, contact the CSI development team or reach out through the website's contact form.

---

*Built with ❤️ for the JKUAT community by the Comrade Support Initiative*

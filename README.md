# Portfolio Website

A modern, responsive portfolio website showcasing full-stack development expertise, AI voice agent setup, and custom web solutions.

## Features

- 🚀 **Rotating Hero Text**: Dynamic text animation showcasing multiple expertise areas
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop
- 🎨 **Interactive Portfolio**: Filterable project showcase with hover effects
- 💼 **Professional Sections**: About, Skills, Achievements, and Contact
- ⚡ **Performance Optimized**: Built with Next.js for fast loading

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Mono
- **Animations**: CSS Transitions & Transforms

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If using git
   git clone <repository-url>
   cd portfolio-website
   
   # Or extract the downloaded ZIP file
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel (Recommended)
1. Push code to GitHub/GitLab/Bitbucket
2. Connect repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to [Netlify](https://netlify.com)

### Other Platforms
1. Build: `npm run build`
2. Start: `npm start`
3. Deploy the built application

## Customization

### Update Content
- **Hero Section**: Edit `src/components/Header.tsx`
- **About**: Edit `src/components/About.tsx`
- **Projects**: Edit `src/components/Portfolio.tsx`
- **Contact**: Edit `src/components/Contact.tsx`

### Styling
- **Colors**: Modify CSS variables in `app/globals.css`
- **Components**: Update Tailwind classes in component files
- **Responsive**: Adjust breakpoints using Tailwind responsive prefixes

### Adding Projects
1. Add project data to the appropriate array in `Portfolio.tsx`
2. Add preview images to the `websiteImages` object
3. Include proper technology tags for filtering

## Project Structure

\`\`\`
├── app/
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Hero section with rotating text
│   │   ├── About.tsx        # About section
│   │   ├── Portfolio.tsx    # Projects showcase
│   │   ├── Contact.tsx      # Contact form
│   │   └── ...
│   └── App.tsx              # Main app component
├── components/ui/           # Reusable UI components
├── lib/                     # Utility functions
└── public/                  # Static assets
\`\`\`

## Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for faster loads
- **CSS Optimization**: Tailwind CSS purging for smaller bundles
- **Font Optimization**: Geist fonts with display swap
- **SEO Optimized**: Proper meta tags and structured data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is for portfolio purposes. Feel free to use as inspiration for your own portfolio.

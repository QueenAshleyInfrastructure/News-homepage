# W. News Homepage

## Project Overview
A responsive news homepage built for the Per Scholas Module 3 SBA — Design & Development.
Challenge sourced from [Frontend Mentor](https://www.frontendmentor.io/) — **News Homepage** (Free, Junior).

## Challenge
Replicate the provided design as accurately as possible using Bootstrap 5 for layout, components, and utilities, supplemented with custom CSS for design fidelity.

## Tech Stack
- **HTML5** — semantic structure (nav, main, article, aside, header)
- **Bootstrap 5.3** — grid system (row, col-lg-*, col-md-*), navbar component, utility classes
- **Custom CSS** — CSS variables, BEM-style naming, responsive breakpoints
- **JavaScript** — lightweight staggered reveal animation on page load

## Folder Structure
```
News-homepage/
├── assets/
│   └── images/
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── design/
├── index.html
└── README.md
```

## Bootstrap Usage
| Feature | Where Used |
|---|---|
| Grid (row / col-lg-8 / col-lg-4 / col-md-4) | Hero + New sidebar, Trending 3-col row |
| Navbar component | Responsive top nav with mobile collapse |
| Utility classes (d-flex, flex-grow-1, g-4) | Card alignment, gap spacing |

## Customizations
- Dark theme via CSS custom properties
- BEM class naming keeps custom styles isolated from Bootstrap
- Staggered fade-in on load via JS

## Challenges & How They Were Solved
- **Hero image height across breakpoints:** min-height + object-fit: cover scales gracefully at every viewport
- **Sidebar matching hero height:** flex-grow-1 and height 100% fills the row evenly
- **Trending cards on mobile:** reduced image dimensions at smaller breakpoints to prevent overflow

## Improvements Given More Time
- Skeleton loading states before images load
- Dark/light theme toggle
- Keyboard-accessible skip-to-content link
- Trending number counter animations on scroll

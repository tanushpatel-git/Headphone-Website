# Cinematic Headphone Animation Website - Project Report

## [1] Project Overview
This project is a high-performance, scroll-driven storytelling website for a premium headphone product. As the user scrolls, a sequence of high-resolution images is rendered on a HTML5 Canvas, creating a smooth, video-like 3D rotation effect. This interaction is synchronized with CSS animations for text and other elements to create an immersive "Scrollytelling" experience.

## [2] Folder Structure
```
/Animation Website Demo
├── public/
│   └── images/              # Sequence: ezgif-frame-001.jpg to 200.jpg
├── src/
│   ├── components/
│   │   ├── Hero.jsx         # Core Canvas Animation Component
│   │   ├── Features.jsx     # Product Features Section
│   │   ├── Specifications.jsx # Tech Specs Section
│   │   └── CallToAction.jsx # Pre-order Section
│   ├── hooks/
│   │   └── useImagePreloader.js # Custom hook for loading assets
│   ├── App.jsx              # Main Layout & Lenis Setup
│   ├── main.jsx             # Entry Point
│   └── index.css            # Global Styles & Typography
├── index.html               # HTML Template
├── package.json             # Dependencies
└── vite.config.js           # Configuration
```

## [3] Technology Stack
- **Core**: [React](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Animation**: [GSAP](https://gsap.com/) (ScrollTrigger) + @gsap/react
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Styling**: Vanilla CSS (CSS Modules approach via `index.css` and Tailwind classes available via setup but utilizing custom CSS for premium feel)
- **Icons**: [Lucide React](https://lucide.dev/)

## [4] Animation Logic Explanation
1.  **Preloading**: The `useImagePreloader` hook loads all 200 frame images into memory (`Image` objects) as soon as the app mounts. This prevents flickering.
2.  **Canvas Rendering**: The `Hero` component sets up a `<canvas>` element.
3.  **Synchronization**: GSAP `ScrollTrigger` is set up to pin the section for 400% of the viewport height.
4.  **Scrubbing**: As the user scrolls, GSAP interpolates a `frame.index` value from 0 to 199.
5.  **Drawing**: On every update (and via `requestAnimationFrame` loop), the canvas context clears and draws the image corresponding to the current integer frame index.

## [5] Complete HTML Code
See [index.html](file:///Users/tanushpatel/Animation Website  Demo/index.html) and [src/main.jsx](file:///Users/tanushpatel/Animation Website  Demo/src/main.jsx).

## [6] Complete CSS Code
See [src/index.css](file:///Users/tanushpatel/Animation Website  Demo/src/index.css).

## [7] Complete JavaScript Code
- **Hero Animation**: [src/components/Hero.jsx](file:///Users/tanushpatel/Animation Website  Demo/src/components/Hero.jsx)
- **Preloader**: [src/hooks/useImagePreloader.js](file:///Users/tanushpatel/Animation Website  Demo/src/hooks/useImagePreloader.js)
- **Main App**: [src/App.jsx](file:///Users/tanushpatel/Animation Website  Demo/src/App.jsx)

## [8] Performance Optimization Notes
- **Canvas vs DOM**: Used Canvas instead of swapping `<img>` src for higher performance (60fps).
- **Asset Preloading**: Images are preloaded to avoid "pop-in" effect.
- **Lenis Smoothing**: Added `Lenis` to smooth out the mouse wheel events, making the frame transitions feel less "stepped".
- **Responsive Resizing**: Canvas calculates `object-fit: cover` math manually to ensure images look good on all screen sizes.

## [9] How to Add or Replace Images
1.  Place your new sequence in `public/images/`.
2.  Ensure they are named `ezgif-frame-XXX.jpg` (e.g., 001, 002... 200).
3.  If you change the number of frames, update `const frameCount = 200;` in `src/components/Hero.jsx`.

## [10] Final Usage Instructions
1.  **Install Dependencies** (if not done):
    ```bash
    npm install
    ```
2.  **Start Development Server**:
    ```bash
    npm run dev
    ```
    Open the link shown (usually http://localhost:5173).
3.  **Build for Production**:
    ```bash
    npm run build
    npm run preview
    ```

Your cinematic headphone scrolling animation website is ready.

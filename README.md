# virtualrealitydemo
This is a high-performance VR Landing Page developed with emphasis on modular DOM architecture and custom-engineered UI components. It goes beyond the design of a static layout by incorporating a fully functional and state-aware shopping experience
A smooth and responsive virtual reality landing page with a custom-designed shopping cart experience and CSS3 design.

1. Custom JavaScript Animation Engine
Instead of using CSS transitions, this project uses a Vanilla JS Animation Controller

Frame-by-Frame Rendering: Utilizes the setInterval function to determine the correct position of the cart tab every 5ms, resulting in a smooth slide-in animation.

State Management: Strategic usage of class toggling  combined with logic to avoid overlapping animations.

Dynamic Visibility: Visible only in the DOM tree of the cart when added.

Live Price Calculation: A state management system for the "Total Amount" that instantly recalculates as users update quantities.
2. Modern CSS3 Visual Suite
Glassmorphism & Transparency: The navbar employs rgba alpha-channeling (transparent-navbar) to achieve a frosted glass overlay effect that remains fixed during scrolling.

Interactive Transform Effects: The products employ a 3D Lift Effect  and cubic-bezier-like transitions on hover.
3. Responsive Layout Engineering
Bootstrap 4 Integration: Employs a mobile-first grid system (col-12 col-md-4) to ensure the VR Kit and Features sections are stacked properly on mobile devices.

🛠️ Tech Stack
HTML5: Semantic structuring.
CSS3: Custom properties and complex animations.
Bootstrap 4: Responsive grid system and utility classes.
JavaScript (ES6): DOM manipulation, interval animations, and arithmetic operations.

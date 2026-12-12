# Divyanshu Sharma | 3D Developer Portfolio

An interactive 3D portfolio website for a Java and MERN stack developer, built with React, Three.js and Tailwind CSS.

**Live site:** [https://your-project.vercel.app](https://portfolio-ten-tawny-54.vercel.app/)

## Features

- Interactive 3D hero with a floating laptop showing animated code
- 3D objects for Java, React, MongoDB and DSA that react to hover
- Mouse parallax, scroll-based camera movement and subtle particles
- Sections for About, Skills, Projects, Education, Achievements and Contact
- Responsive layout for mobile, tablet and desktop
- Loading animation, custom cursor and smooth scrolling
- Lazy-loaded 3D scene and sections for faster page loads
- Fallback background when WebGL is unavailable
- SEO meta tags and structured data

## Tech Stack

- React 18 and Vite
- Three.js, React Three Fiber and Drei
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

```bash
git clone https://github.com/Divyanshu9837/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
portfolio/
├── public/              # Resume PDF and favicon
├── src/
│   ├── components/      # Hero, Scene (3D), Nav, Sections, Cursor, Loader, ui
│   ├── data.js          # All portfolio content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
└── vite.config.js
```

## Customization

- Edit your details, skills and projects in `src/data.js`.
- Replace `public/Divyanshu_Sharma_Resume.pdf` to update the downloadable resume.
- Add `repo` and `live` links to each project in `src/data.js`.

## Deployment

Deployed on Vercel. Connect the GitHub repository, keep the default Vite settings (build command `npm run build`, output directory `dist`), and deploy.

## Contact

- Email: divyanshu983770@gmail.com
- LinkedIn: https://www.linkedin.com/in/divyanshu-sharma-452707256
- GitHub: https://github.com/Divyanshu9837

## License

This project is for personal portfolio use.

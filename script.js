/* Omkar Portfolio - script.js
   Add future experience, blogs, and projects in these arrays.
*/

const experiences = [
  {
    company: "CRISiSLab",
    role: "Research Intern",
    period: "Feb 2026 – Present",
    logo: "assets/logos/crisislab.jpeg",
    summary:
      "Working on AI-ready flood text datasets using LLM-assisted extraction, structured event modelling, PostgreSQL storage and data quality workflows. Focused on turning unstructured news into reliable data."
  },
  {
    company: "Antarctica New Zealand",
    role: "Data Management Coordinator",
    period: "Feb 2025 – Jun 2025",
    logo: "assets/logos/antarctica.png",
    summary:
      "Built data dashboards and tools for scientific data exploration, metadata quality and geospatial workflows. Improved accessibility of complex datasets for technical and non-technical users."
  },
  {
    company: "Oceanum",
    role: "Data Science Intern",
    period: "Nov 2024 – Feb 2025",
    logo: "assets/logos/oceanum.jpeg",
    summary:
      "Worked with large scientific and climate datasets, building automation workflows, dashboards and data products. Helped convert raw data into usable insights for research and operational decision-making."
  },
  {
    company: "Infosys",
    role: "Technology Analyst",
    period: "Feb 2021 – Feb 2024",
    logo: "assets/logos/infosys.jpeg",
    summary:
      "Built enterprise full-stack solutions using Java Spring Boot, React/Angular, SQL, APIs and Azure workflows. Worked on bug analysis, risk exposure, automation and operational platforms for large-scale teams."
  },
  
  
  
];

const blogs = [
  {
    title: "LLMs Felt Like Magic. RAG Showed Me the Engineering Behind It.",
    description: "A beginner-friendly reflection on how RAG turns LLMs from magical text generators into more grounded, searchable and engineering-driven AI systems.",
    image: "assets/blogs/blog-1.png",
    url: "https://medium.com/@joshiomkar869/llms-felt-like-magic-rag-showed-me-the-engineering-behind-it-aeb58d5617b0"
  },
  {
    title: "A Day That Changed How I See Web Security",
    description: "A personal story explaining how one early internet experience shaped a deeper awareness of web security, digital risk and responsible technology use.",
    image: "assets/blogs/blog-2.png",
    url: "https://medium.com/@joshiomkar869/a-day-that-changed-how-i-see-web-security-38e260458967"
  },
  {
    title: "I Asked the Data: Will Earth Be the Same in 20 Years?",
    description: "A data-science perspective on climate change, showing how patterns, anomalies and long-term datasets help us understand environmental change more clearly.",
    image: "assets/blogs/blog-3.png",
    url: "https://medium.com/@joshiomkar869/i-asked-the-data-will-earth-be-the-same-in-20-years-7e3fce889051"
  },
  {
    title: "Why The Conjuring: The Last Rites movie reminded me of Data Science?",
    description: "A creative comparison between horror storytelling and data science, connecting clues, hidden patterns and interpretation with analytical thinking.",
    image: "assets/blogs/blog-4.png",
    url: "https://medium.com/@joshiomkar869/why-the-conjuring-the-last-rites-movie-reminded-me-of-data-science-bd29e3484c1a"
  },
  {
    title: "Why data cleaning is 80% of Data Scientist’s job?",
    description: "A practical explanation of why real data science depends heavily on cleaning, validation and preparation before meaningful analysis can happen.",
    image: "assets/blogs/blog-5.png",
    url: "https://medium.com/@joshiomkar869/why-the-conjuring-the-last-rites-movie-reminded-me-of-data-science-bd29e3484c1a"
  },
  {
    title: "Why I love and also hate NetCDF file format ?",
    description: "A relatable technical reflection on the strengths and frustrations of working with NetCDF files in scientific and climate data projects.",
    image: "assets/blogs/blog-6.png",
    url: "https://medium.com/@joshiomkar869/why-i-love-and-also-hate-netcdf-file-format-fe5ae3c45205"
  },
  {
    title: "Are we outsourcing our mind by depending too much on ChatGPT?",
    description: "A thoughtful discussion on the benefits and risks of relying heavily on ChatGPT, especially around thinking, learning and independent problem-solving.",
    image: "assets/blogs/blog-7.png",
    url: "https://medium.com/@joshiomkar869/are-we-outsourcing-our-mind-by-depending-too-much-on-chatgpt-9c8959fea82b"
  },
];

const projects = [
  {
    title: "AI Agent for SLA & Support Performance Analytics",
    description: "Built an end-to-end AI-powered IT support analytics platform that transforms ticket data into actionable operational insights. The solution combines Python-based data preparation, a five-page Power BI dashboard, external data enrichment, and an AI assistant for analysing ticket trends, SLA performance, recurring issues, team workload, and resolution efficiency through natural-language queries.",
    image: "assets/projects/project-7.png",
    url: "https://github.com/Omi-joshi007/techsolve-it-support-intelligence-hub",
    category: "ai",
    tags: ["Python", "Power BI", "OpenAI", "Data Analytics", "AI Assistant", "IT Support"]
  },
  {
    title: "Antarctic Climate Data Explorer",
    description: "Built an interactive Antarctic climate data dashboard to help researchers explore complex environmental datasets through clear visualisations, filters, and map-based insights. The platform improved data accessibility and made it easier to analyse long-term polar climate patterns for research and decision-making.",
    image: "assets/projects/project-1.png",
    url: "https://p-skrips-app-af3d-prod.app.oceanum.io/",
    category: "dashboard",
    tags: ["Python", "Visualisation", "Environmental Analytics", "Scientific Dashboard"]
  },
  {
    title: "HR Attrition & Workforce Insights",
    description: "Built a Power BI workforce analytics dashboard to identify key employee attrition patterns across departments, roles, demographics, job satisfaction, and business travel factors. The dashboard helps HR teams understand retention risks, monitor workforce trends, and make data-driven decisions to improve engagement and reduce attrition.",
    image: "assets/projects/project-2.png",
    url: "https://github.com/Omi-joshi007/HR-Attrition-Workforce-Insights-Dashboard-Power-BI",
    category: "business-intelligence",
    tags: ["Power BI", "Data Analysis","DAX","HR Analytics","Visualization"]
  },
  {
    title: "NZ South Island Habitability Mapper",
    description: "Built a geospatial analysis project to identify potentially uninhabitable or high-risk regions across New Zealand’s South Island using environmental, terrain, and spatial data. The project applied data processing, mapping, and analytical techniques to support location-based risk assessment and regional planning insights.",
    image: "assets/projects/project-3.png",
    url: "https://github.com/Omi-joshi007/Identifying-Uninhabitable-Regions-in-South-Island-New-Zealand",
    category: "geospatial",
    tags: ["Geospatial Analysis", "Python", "GIS", "Data Visualization", "Spatial Analytics"]
  },
  {
    title: "Diabetes Risk Prediction Tool",
    description: "Built a machine learning tool to predict diabetes risk using patient health indicators and classification-based modelling techniques for early clinical awareness and preventive healthcare decision support. The project applied data preprocessing, model training, evaluation, and prediction workflows to support early health-risk identification.",
    image: "assets/projects/project-4.png",
    url: "https://github.com/Omi-joshi007/Diabetes-Prediction-Tool",
    category: "machine-learning",
    tags: ["Machine Learning", "Python", "Classification", "Healthcare Analytics", "Data Preprocessing"]
  },
  {
    title: "Electricity Price Forecasting",
    description: "Built a time-series forecasting project to predict electricity prices using historical price patterns and machine learning techniques for smarter energy planning decisions. The project applied data preprocessing, feature engineering, model training, and forecast evaluation to support energy market analysis and price trend understanding.",

    image: "assets/projects/project-5.png",
    url: "https://github.com/Omi-joshi007/Electricity_Prices_Forecasting_TIme_Series",
    category: "machine-learning",
    tags: ["Time Series Forecasting", "Machine Learning", "Python", "Feature Engineering", "Energy Analytics"]
  },

];

AOS.init({ duration: 900, easing: "ease-out-cubic", once: true, offset: 80 });
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const timeline = document.getElementById("timeline");
experiences.forEach((item, index) => {
  const element = document.createElement("div");
  element.className = "timeline-item";
  element.setAttribute("data-aos", index % 2 === 0 ? "fade-right" : "fade-left");

  element.innerHTML = `
    <div class="timeline-card">
      <h3>${item.company}</h3>
      <h4>${item.role}</h4>
      <p class="period">${item.period}</p>
      <p>${item.summary}</p>
    </div>

    <div class="timeline-logo">
      <img src="${item.logo}" alt="${item.company} logo" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=&quot;logo-fallback&quot;>${item.company.charAt(0)}</span>'">
    </div>

    <div></div>
  `;
  timeline.appendChild(element);
});

const blogWrapper = document.getElementById("blogWrapper");
blogs.forEach(blog => {
  const slide = document.createElement("div");
  slide.className = "swiper-slide";
  slide.innerHTML = `
    <a href="${blog.url}" target="_blank" class="blog-card">
      <div class="thumbnail"><img src="${blog.image}" alt="${blog.title}"></div>
      <div class="card-body">
        <h3>${blog.title}</h3>
        <p>${blog.description}</p>
        <span class="card-link">Read on Medium →</span>
      </div>
    </a>
  `;
  blogWrapper.appendChild(slide);
});

new Swiper(".blogSwiper", {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  grabCursor: true,

  navigation: {
    nextEl: ".blogSwiper .swiper-button-next",
    prevEl: ".blogSwiper .swiper-button-prev",
  },

  pagination: {
    el: ".blogSwiper .swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    760: { slidesPerView: 2 },
    1100: { slidesPerView: 3 },
  },
});

const projectGrid = document.getElementById("projectGrid");
let projectSwiper;

function renderProjects(filter = "all") {
  projectGrid.innerHTML = "";
  const filtered = filter === "all" ? projects : projects.filter(project => project.category === filter);

  filtered.forEach(project => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";

    const card = document.createElement("a");
    card.className = "project-card";
    card.href = project.url;
    card.target = "_blank";

    card.innerHTML = `
      <div class="thumbnail"><img src="${project.image}" alt="${project.title}"></div>
      <div class="card-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <span class="card-link">Open GitHub →</span>
        <div class="tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
    `;
    slide.appendChild(card);
    projectGrid.appendChild(slide);
      });

        if (projectSwiper) {
        projectSwiper.destroy(true, true);
      }

      projectSwiper = new Swiper(".projectSwiper", {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: filtered.length > 3,
        grabCursor: true,

        navigation: {
          nextEl: ".projectSwiper .swiper-button-next",
          prevEl: ".projectSwiper .swiper-button-prev",
        },

        pagination: {
          el: ".projectSwiper .swiper-pagination",
          clickable: true,
        },

        breakpoints: {
          760: { slidesPerView: 2 },
          1100: { slidesPerView: 3 },
        },
      });

      AOS.refresh();

}

renderProjects();

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const successPopup = document.getElementById("successPopup");
const popupClose = document.getElementById("popupClose");

contactForm.addEventListener("submit", event => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    event.preventDefault();
    formMessage.textContent = "Please complete all fields before submitting.";
    return;
  }

  formMessage.textContent = "Sending your message...";

  setTimeout(() => {
    successPopup.classList.add("show");
    formMessage.textContent = "";
    contactForm.reset();
  }, 900);
});

popupClose.addEventListener("click", () => {
  successPopup.classList.remove("show");
});

successPopup.addEventListener("click", event => {
  if (event.target === successPopup) {
    successPopup.classList.remove("show");
  }
});

gsap.from(".logo", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" });
gsap.from(".nav-links li", { y: -20, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" });

const canvas = document.getElementById("starsCanvas");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.6 + 0.4,
    speed: Math.random() * 0.35 + 0.08
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(93, 232, 255, 0.75)";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateStars();

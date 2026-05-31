document.addEventListener('DOMContentLoaded', () => {

    // 1. Typing Effect for Hero Title
    const typingElement = document.querySelector('.typed-text');
    const textToType = "JD College of Engineering and Management, Nagpur";
    let typeIndex = 0;

    function typeWriter() {
        if (typeIndex < textToType.length) {
            typingElement.innerHTML += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(typeWriter, 50); // Typing speed
        } else {
            const cursor = document.querySelector('.cursor');
            if(cursor) cursor.style.display = 'none'; // Hide cursor when done
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);

    // 2. Navbar Scroll Color Change
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 4. Fade-in on Scroll Animation using IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-on-scroll').forEach((el) => {
        observer.observe(el);
    });

    // 5. Dynamic Student Profiles to keep HTML short
    const students = [
        { name: "Arundhati Shinde", dept: "Data Science", img: "arundhati.jpg", skills: ["Python", "JavaScript", "HTML"], bio: "Passionate about data analysis and building intelligent models.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Photography", "Reading", "Traveling"], projects: [{name: "Data Visualizer", desc: "Interactive dashboard for real-time analytics."}, {name: "Sentiment Analyzer", desc: "NLP-based app to analyze product reviews."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] },
        { name: "Sakshant Waghmare", dept: "Data Science", img: "sakshant.jpg", skills: ["HTML", "CSS", "Python"], bio: "Dedicated to creating seamless web experiences and data-driven solutions.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Coding", "Gaming", "Music"], projects: [{name: "JDCOEM Portfolio", desc: "Modern student showcase platform."}, {name: "Cyber Calc", desc: "A futuristic 3D calculator interface."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}, {icon: "fa-instagram", link: "#"}] },
        { name: "Aarya Khetan", dept: "Data Science", img: "aarya.jpg", skills: ["Data Analytics", "Python", "CSS"], bio: "Focused on extracting actionable insights from complex datasets.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Sketching", "Podcasts", "Badminton"], projects: [{name: "Market Predictor", desc: "Machine learning model for stock trends."}, {name: "Data Scraper API", desc: "Fast data extraction tool."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] },
        { name: "Gokul Pawar", dept: "Data Science", img: "gokul.jpg", skills: ["JavaScript", "Python", "HTML"], bio: "Innovative developer merging frontend skills with analytical logic.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Trekking", "Photography", "Football"], projects: [{name: "Weather App", desc: "Real-time weather tracking with JS."}, {name: "Sales Analytics", desc: "Business intelligence reporting."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] },
        { name: "Samiksha Bansod", dept: "Data Science", img: "samiksha.jpg", skills: ["Data Analytics", "Python", "CSS"], bio: "Enthusiastic about data science applications and modern UI design.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Blogging", "Painting", "Reading"], projects: [{name: "UI/UX Case Study", desc: "Redesign of popular e-commerce app."}, {name: "Health Tracker", desc: "Dashboard for fitness data."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] },
        { name: "Gaurav Dhage", dept: "Data Science", img: "gaurav.jpg", skills: ["HTML", "JavaScript", "Python"], bio: "Tech enthusiast building robust web applications and data pipelines.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Cycling", "Tech Exploring", "Chess"], projects: [{name: "Task Manager", desc: "Full-stack productivity application."}, {name: "API Gateway", desc: "Custom router for microservices."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] },
        { name: "Adhishri Kadu", dept: "Mechanical Engineering", img: "adhishri.jpg", skills: ["AutoCAD", "Design", "Problem Solving"], bio: "Aspiring mechanical engineer with a strong foundation in design.", year: "3rd Year B.Tech", college: "JD College of Engineering and Management", work: "Working at The Unified Media", hobbies: ["Designing", "DIY Crafts", "Music"], projects: [{name: "CAD Engine Model", desc: "Detailed 3D model of a V8 engine."}, {name: "Thermodynamics Sim", desc: "Analysis of heat transfer."}], socials: [{icon: "fa-linkedin", link: "#"}, {icon: "fa-github", link: "#"}] }
    ];

    const profilesGrid = document.getElementById('profiles-grid');
    if (profilesGrid) {
        students.forEach((student, index) => {
            const delay = index * 0.1;
            const skillsHtml = student.skills.map(s => `<span>${s}</span>`).join('');
            profilesGrid.innerHTML += `
                <div class="card card-entrance" style="animation-delay: ${delay}s;" data-index="${index}">
                    <div class="card-img-wrapper">
                        <img src="images/${student.img}" alt="${student.name}" onerror="this.src='https://via.placeholder.com/300'">
                        <div class="img-gradient"></div>
                        <div class="trophy-icon"><i class="fa-solid fa-trophy"></i></div>
                        <div class="package-box"><span>EXPERT</span>${student.skills[0]}</div>
                    </div>
                    <div class="card-content">
                        <h3 class="student-name">${student.name}</h3>
                        <div class="divider"></div>
                        <p class="company"><i class="fa-regular fa-building"></i> ${student.dept}</p>
                    </div>
                </div>`;
        });

        profilesGrid.innerHTML += `
            <div class="skills-overview-card card-entrance" style="animation-delay: 0.8s;">
                <div class="skills-header">
                    <h4>CORE COMPETENCIES</h4>
                    <h2>TECHNOLOGIES & DOMAINS</h2>
                    <p>Our students possess a diverse skill set ranging from advanced data analytics and software development to core mechanical engineering, preparing them for top-tier professional roles.</p>
                </div>
                <div class="skills-bars">
                    <div class="skill-bar-item">
                        <div class="skill-icon" style="color: #2196F3; background: rgba(33, 150, 243, 0.1);"><i class="fa-solid fa-code"></i></div>
                        <div class="skill-info">
                            <div class="skill-title"><span>Web Development</span> <span class="percent" style="color: #2196F3;">90%</span></div>
                            <div class="progress-bar"><div class="progress" style="width: 90%; background: #2196F3;"></div></div>
                            <div class="skill-desc">JavaScript, HTML, CSS, Frontend Tech</div>
                        </div>
                    </div>
                    <div class="skill-bar-item">
                        <div class="skill-icon" style="color: #4CAF50; background: rgba(76, 175, 80, 0.1);"><i class="fa-solid fa-chart-line"></i></div>
                        <div class="skill-info">
                            <div class="skill-title"><span>Data Science & Analytics</span> <span class="percent" style="color: #4CAF50;">85%</span></div>
                            <div class="progress-bar"><div class="progress" style="width: 85%; background: #4CAF50;"></div></div>
                            <div class="skill-desc">Python, Machine Learning, Data Visualization</div>
                        </div>
                    </div>
                    <div class="skill-bar-item">
                        <div class="skill-icon" style="color: #FF8C00; background: rgba(255, 140, 0, 0.1);"><i class="fa-solid fa-gear"></i></div>
                        <div class="skill-info">
                            <div class="skill-title"><span>Mechanical Engineering</span> <span class="percent" style="color: #FF8C00;">60%</span></div>
                            <div class="progress-bar"><div class="progress" style="width: 60%; background: #FF8C00;"></div></div>
                            <div class="skill-desc">AutoCAD, SolidWorks, Core Design</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 6. Modal Logic
    const modal = document.getElementById('student-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');

    if (modal && modalBody) {
        document.querySelectorAll('.card:not(.skills-overview-card)').forEach(card => {
            card.addEventListener('click', () => {
                const index = card.getAttribute('data-index');
                const student = students[index];
                
                modalBody.innerHTML = `
                    <div class="portfolio-header stagger-1">
                        <div class="portfolio-img-container">
                            <img src="images/${student.img}" alt="${student.name}" onerror="this.src='https://via.placeholder.com/150'">
                        </div>
                        <div>
                            <h2>${student.name}</h2>
                            <p class="portfolio-dept">${student.dept}</p>
                            <p class="portfolio-edu"><i class="fa-solid fa-graduation-cap"></i> ${student.year}, ${student.college}</p>
                            <p class="portfolio-work"><i class="fa-solid fa-briefcase"></i> ${student.work}</p>
                            <div class="portfolio-socials">
                                ${student.socials.map(s => `<a href="${s.link}" target="_blank"><i class="fa-brands ${s.icon}"></i></a>`).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="portfolio-details">
                        <h3 class="stagger-2">About Me</h3>
                        <p class="stagger-2">${student.bio}</p>
                        <p class="stagger-2" style="margin-top: -10px; color: var(--orange); font-size: 0.95rem;">
                            <i class="fa-solid fa-rocket"></i> Enthusiastic about establishing our own startup, <strong>The Unified Media</strong>—a dynamic social media agency dedicated to helping brands and individuals exponentially grow their online presence.
                        </p>
                        
                        <h3 class="stagger-3">Featured Projects</h3>
                        <div class="portfolio-projects stagger-3">
                            ${student.projects.map(p => `
                                <div class="project-item">
                                    <h4>${p.name}</h4>
                                    <p>${p.desc}</p>
                                </div>
                            `).join('')}
                        </div>

                        <h3 class="stagger-4">Top Skills</h3>
                        <div class="skills-list stagger-4">
                            ${student.skills.map(s => `<span>${s}</span>`).join('')}
                        </div>

                        <h3 class="stagger-5">Hobbies</h3>
                        <div class="hobbies-list stagger-5">
                            ${student.hobbies.map(h => `<span>${h}</span>`).join('')}
                        </div>
                    </div>
                `;
                
                // Reset animation
                modalBody.classList.remove('animate-modal');
                void modalBody.offsetWidth; // Trigger reflow
                modalBody.classList.add('animate-modal');
                
                modal.style.display = 'block';
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

});

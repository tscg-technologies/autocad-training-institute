const courses = [
  { id: "autocad-2d", title: "AutoCAD 2D Drafting", category: "Drafting", duration: "6 weeks", level: "Beginner", image: "autocad-2d-training", description: "Build a foundation in accurate 2D plans, annotations, layers and plotted drawings.", modules: ["Workspace and drawing setup", "Precision tools and coordinates", "Layers, line types and properties", "Editing and reusable blocks", "Dimensions and annotations", "Layouts, plotting and a floor plan"], project: "A fully dimensioned residential floor plan." },
  { id: "autocad-3d", title: "AutoCAD 3D Modelling", category: "Modelling", duration: "8 weeks", level: "Intermediate", image: "autocad-3d-training", description: "Explore 3D workspaces, solid modelling tools and clear presentation views.", modules: ["3D workspace and view controls", "Primitives and coordinate systems", "Solid creation and editing", "Boolean operations", "Materials and visual styles", "Model presentation exercise"], project: "A simple 3D building or product model." },
  { id: "civil-cad", title: "Civil CAD Drafting", category: "Civil", duration: "8 weeks", level: "Beginner", image: "civil-cad-training", description: "Practice civil drawing conventions through plans, sections and site layouts.", modules: ["Civil drawing conventions", "Scale, units and templates", "Site and setting-out plans", "Plans, sections and elevations", "Dimensions and schedules", "Plotting a coordinated drawing set"], project: "A small site plan with a building layout." },
  { id: "mechanical-cad", title: "Mechanical CAD Drafting", category: "Mechanical", duration: "8 weeks", level: "Beginner", image: "mechanical-cad-training", description: "Create mechanical component drawings with views, dimensions and clear notes.", modules: ["Engineering drawing fundamentals", "Geometric construction and tools", "Orthographic and isometric views", "Hatching, sections and detail views", "Fits, dimensions and tolerances overview", "Component drawing project"], project: "A dimensioned mechanical component sheet." },
  { id: "architectural-drafting", title: "Architectural Drafting", category: "Architecture", duration: "8 weeks", level: "Beginner", image: "architectural-drafting", description: "Develop architectural plans, elevations and presentation-ready drawing sheets.", modules: ["Architectural drawing standards", "Plans, walls, doors and windows", "Reusable symbols and layer sets", "Elevations and sections", "Room labels and dimensions", "Small residential drawing package"], project: "A coordinated residential plan and elevation." },
  { id: "course-details?course=structural-drawing", title: "Structural Drawing", category: "Civil", duration: "6 weeks", level: "Intermediate", image: "structural-drawing", description: "Read and draft illustrative structural details, grids and reinforcement annotations.", modules: ["Drawing setup and structural grids", "Foundation layout conventions", "Column and beam schedules", "Sections and connection details", "Annotation and drawing coordination", "Structural detail sheet"], project: "An illustrative structural detail sheet." },
  { id: "course-details?course=electrical-cad", title: "Electrical CAD Drafting", category: "Electrical", duration: "6 weeks", level: "Beginner", image: "engineering-design", description: "Organize clear electrical layouts using symbols, layers and documentation.", modules: ["Electrical drawing conventions", "Symbols and layer standards", "Lighting and power layouts", "Circuit and panel annotations", "Schedules and sheet setup", "Small electrical layout project"], project: "A simple annotated electrical floor layout." },
  { id: "course-details?course=advanced-cad", title: "Advanced CAD Techniques", category: "Advanced", duration: "10 weeks", level: "Advanced", image: "technical-training", description: "Refine efficient drafting habits, drawing organization and documentation workflows.", modules: ["Advanced selection and editing", "Blocks and external references", "CAD standards and templates", "Annotation and sheet organization", "Drawing review workflows", "Coordinated documentation exercise"], project: "A multi-sheet coordinated drawing exercise." }
];

const projects = [
  { title: "Compact Home Floor Plan", category: "Architecture", image: "floor-plan-drawing", description: "A fictional student exercise in room planning, dimensions and annotations." },
  { title: "Housing Elevation Study", category: "Architecture", image: "student-project-01", description: "An illustrative front elevation with a clean drawing hierarchy." },
  { title: "Small Apartment Layout", category: "Architecture", image: "student-project-02", description: "A fictional apartment layout developed as a 2D drafting exercise." },
  { title: "Mechanical Component", category: "Mechanical", image: "mechanical-component-model", description: "A practice component with orthographic views and basic dimensions." },
  { title: "3D Building Massing", category: "3D Models", image: "3d-building-model", description: "A conceptual building massing model made for a demo studio exercise." },
  { title: "Interior Space Layout", category: "Architecture", image: "student-project-03", description: "A fictional interior planning sheet with furniture and circulation." },
  { title: "Engineering Detail Sheet", category: "Engineering", image: "engineering-design", description: "A sample technical drawing sheet for a classroom assignment." },
  { title: "Structural Grid Study", category: "Engineering", image: "structural-drawing", description: "An illustrative grid and structural annotation practice drawing." },
  { title: "3D Form Exploration", category: "3D Models", image: "autocad-3d-training", description: "A student demo exploring simple solid forms and model views." }
];

const questions = [
  ["What is AutoCAD?", "Demo information: AutoCAD is a computer-aided design application used in many fields to create and document 2D drawings and 3D models. This fictional institute is not affiliated with any software vendor."],
  ["Who can join the courses?", "Demo information: The illustrative courses are intended for beginners, students, diploma holders, graduates and working professionals interested in technical drawing."],
  ["Are beginner-level courses available?", "Demo information: Yes. The sample course list includes beginner-friendly introductory options. No prior CAD experience is assumed for those courses."],
  ["What is the course duration?", "Demo information: Sample durations range from six to ten weeks, depending on the course. Actual dates and schedules are fictional."],
  ["Are practical sessions included?", "Demo information: The fictional course outlines include guided drafting exercises and sample projects alongside foundational concepts."],
  ["Do you provide course completion certificates?", "Demo information: Any course completion certificate mentioned here is illustrative only. No real course, accreditation, or certificate is being offered."]
];

const page = document.body.dataset.page || "home";
const main = document.querySelector("#main");
const imageAliases = {
  "architectural-drafting": "floor-plan-drawing",
  "engineering-design": "structural-drawing",
  "mechanical-cad-training": "mechanical-component-model",
  "student-project-01": "student-project-02"
};
const imagePath = name => `assets/images/Google_Flow_Images/${imageAliases[name] || name}.webp`;
const image = (name, alt, cls = "") => `<img class="${cls}" src="${imagePath(name)}" alt="${alt}" loading="lazy">`;
const courseHref = course => course.id.includes("?")
  ? `course-details.html?course=${encodeURIComponent(course.title)}`
  : `${course.id}.html`;
const courseCard = course => `
  <article class="course-card">
    <a href="${courseHref(course)}" aria-label="View ${course.title} details">${image(course.image, `${course.title} technical drawing illustration`)}</a>
    <div class="course-body">
      <div class="course-meta"><span>${course.category}</span><span>${course.level}</span></div>
      <h3><a href="${courseHref(course)}" style="text-decoration:none">${course.title}</a></h3>
      <p>${course.description}</p>
      <div class="course-bottom"><span>${course.duration} · Demo duration</span><span>Illustrative</span></div>
      <div class="course-links"><a class="text-link" href="${courseHref(course)}">View details →</a><a class="text-link" href="enquire.html?course=${encodeURIComponent(course.title)}">Enquire →</a></div>
    </div>
  </article>`;
const projectCard = (project, index) => `
  <article class="project-card" data-category="${project.category}">
    <button class="project-thumb" type="button" data-project-index="${index}" aria-label="Open project: ${project.title}">
      ${image(project.image, project.title)}
    </button>
    <div class="project-info"><span>${project.category} · Fictional student demo</span><h3>${project.title}</h3><p class="muted" style="margin-top:7px;font-size:12px">${project.description}</p></div>
  </article>`;
const pageBanner = (title, description, crumb = "Overview") => `
  <section class="page-banner"><div class="container">
    <div class="breadcrumbs"><a href="index.html">Home</a><span>/</span><span>${crumb}</span></div>
    <span class="eyebrow">Auto CAD Training Institute</span><h1>${title}</h1><p>${description}</p>
  </div></section>`;
const heading = (eyebrow, title, copy = "") => `<div class="section-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${copy ? `<p>${copy}</p>` : ""}</div>`;
const cta = (title = "Start Your CAD Learning Journey Today", copy = "Explore an illustrative course and find a learning path that suits your interests.") => `
  <section class="section-tight"><div class="container"><div class="cta-band"><div class="cta-content"><div><span class="eyebrow">Your next step</span><h2>${title}</h2><p>${copy}</p></div><a class="btn btn-light" href="enquire.html">Enquire About Courses <span aria-hidden="true">→</span></a></div></div></div></section>`;
const faqMarkup = () => `<div class="faq-list">${questions.map((item, i) => `<details class="faq-item"${i === 0 ? " open" : ""}><summary>${item[0]}</summary><p>${item[1]}</p></details>`).join("")}</div>`;
const formMarkup = () => `
  <form class="enquiry-form" novalidate>
    <div class="form-grid">
      <div class="field"><label for="full-name">Full Name *</label><input id="full-name" name="name" autocomplete="name" minlength="2" required placeholder="Your name"></div>
      <div class="field"><label for="email">Email Address *</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></div>
      <div class="field"><label for="phone">Phone Number *</label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ .\\-]{7,20}" required placeholder="+91 00000 00000"></div>
      <div class="field"><label for="qualification">Educational Qualification *</label><select id="qualification" name="qualification" required><option value="">Select an option</option><option>School student</option><option>Diploma</option><option>Undergraduate</option><option>Graduate</option><option>Working professional</option><option>Other</option></select></div>
      <div class="field"><label for="course">Course Interested In *</label><select id="course" name="course" required><option value="">Choose a course</option>${courses.map(c => `<option>${c.title}</option>`).join("")}</select></div>
      <div class="field"><label for="mode">Preferred Learning Mode *</label><select id="mode" name="mode" required><option value="">Select a mode</option><option>Classroom (demo)</option><option>Online (demo)</option><option>Flexible / discuss options</option></select></div>
      <div class="field field-wide"><label for="message">Message</label><textarea id="message" name="message" maxlength="600" placeholder="Tell us what you would like to learn"></textarea></div>
    </div>
    <button class="btn form-submit" type="submit">Submit Demo Enquiry <span aria-hidden="true">→</span></button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>`;

function renderHome() {
  const featured = courses.slice(0, 4);
  return `
  <section class="hero"><img class="hero-image" src="${imagePath("hero-autocad-training")}" alt="" fetchpriority="high"><div class="container hero-inner"><div class="hero-copy">
    <span class="eyebrow">Practical technical learning · India</span>
    <h1>Learn Design.<br>Build Technical Skills.<br><span>Shape Your Future.</span></h1>
    <p>Develop practical CAD drafting and design skills through structured technical training and hands-on learning.</p>
    <div class="hero-buttons"><a class="btn" href="courses.html">Explore Courses <span aria-hidden="true">→</span></a><a class="btn btn-light" href="enquire.html">Enquire Now</a></div>
    <div class="hero-meta"><span>Hands-on learning</span><span>Structured modules</span><span>Fictional demo institute</span></div>
  </div></div><div class="blueprint-chip">Drafting · Design · Discovery</div></section>
  <div class="stat-strip"><div class="container stat-grid"><div class="stat-item"><strong>08</strong><span>Illustrative course paths</span></div><div class="stat-item"><strong>2D + 3D</strong><span>Drawing and modelling</span></div><div class="stat-item"><strong>01:01</strong><span>Guided demo projects</span></div><div class="stat-item"><strong>All levels</strong><span>Beginner to advanced</span></div></div></div>
  <section class="section section-white"><div class="container about-grid"><div class="image-stack">${image("institute-about", "Illustration of a technical learning studio")}<div class="image-note"><strong>Learn by doing</strong><span>A considered, student-focused approach to technical drawing.</span></div></div><div class="about-copy"><span class="eyebrow">About the institute</span><h2>Building Technical Skills Through Practical Learning</h2><p>Auto CAD Training Institute is a fictional learning concept for students and professionals curious about computer-aided drafting and design.</p><p>Our demo approach pairs clear instruction with guided practice, so learners can explore drawing tools, develop sound drafting habits and build confidence one exercise at a time.</p><ul class="check-list"><li>Structured, step-by-step course modules</li><li>Practice-led lessons and guided drawing exercises</li><li>Supportive teaching for different experience levels</li></ul><a class="text-link" href="about.html">Discover our approach →</a></div></div></section>
  <section class="section"><div class="container">${heading("Explore learning paths", "Our Courses", "Illustrative course outlines for architectural, civil, mechanical and general CAD drafting interests.")}<div class="course-grid">${featured.map(courseCard).join("")}</div><div style="text-align:center;margin-top:30px"><a class="btn btn-outline" href="courses.html">View All Courses →</a></div></div></section>
  <section class="section section-white"><div class="container">${heading("Why learn with us", "A practical, learner-first approach")}<div class="feature-grid">${featureCards().join("")}</div></div></section>
  <section class="section section-dark"><div class="container"><span class="eyebrow">A clear path from basics to practice</span><h2 style="margin-top:12px">Training Methodology</h2><div class="steps">${methodSteps()}</div><div style="margin-top:28px"><a class="btn btn-light" href="training-methodology.html">Explore the learning process →</a></div></div></section>
  <section class="section"><div class="container">${heading("Tools & skills", "Build a strong drafting foundation", "Explore transferable drawing, modelling and documentation skills through original, software-neutral demonstrations.")}<div class="skills-grid">${skills()}</div></div></section>
  <section class="section section-white"><div class="container">${heading("Made in the classroom", "Student Project Gallery", "Fictional student demo projects show how course concepts can come together.")}<div class="project-grid">${projects.slice(0, 3).map(projectCard).join("")}</div><div style="margin-top:25px"><a class="text-link" href="student-projects.html">View all demo projects →</a></div></div></section>
  <section class="section"><div class="container">${heading("Student voices", "Learning, one drawing at a time", "Fictional demo testimonials. Names and feedback below are illustrative, not real endorsements.")}<div class="testimonials">${testimonials()}</div></div></section>
  <section class="section section-white"><div class="container" style="max-width:820px">${heading("A few quick answers", "Frequently Asked Questions")}<div class="demo-note">All answers are fictional demo information</div>${faqMarkup()}<div style="margin-top:22px"><a class="text-link" href="faq.html">See all FAQs →</a></div></div></section>${cta()}`;
}

function featureCards() {
  const features = [
    ["01", "Practical Training", "Build confidence with guided exercises and regular drawing practice."],
    ["02", "Experienced Demo Instructors", "Learn through clear explanations and illustrative instructor-led sessions."],
    ["03", "Hands-on Projects", "Apply new skills in realistic, fictional drafting assignments."],
    ["04", "Structured Course Modules", "Progress from drawing fundamentals to a well-presented final sheet."],
    ["05", "Flexible Learning Options", "Explore illustrative classroom and online learning modes."],
    ["06", "Career Guidance", "Get general guidance on developing a technical drawing portfolio."]
  ];
  return features.map(item => `<article class="feature-card"><div class="feature-icon">${item[0]}</div><h3>${item[1]}</h3><p>${item[2]}</p></article>`);
}
function methodSteps() {
  return ["Introduction to CAD Tools", "Technical Drawing Basics", "Practical Drafting Exercises", "Realistic Demo Projects", "Final Skill Assessment"].map((item, i) => `<article class="step"><div class="step-number">0${i + 1}</div><h3>${item}</h3><p>${["Get familiar with workspaces, units and precision tools.", "Understand line work, scale, symbols and drawing conventions.", "Practice common drafting tasks with guided feedback.", "Apply your skills to a clearly scoped demo assignment.", "Review your drawing and identify the next skills to develop."][i]}</p></article>`).join("");
}
function skills() {
  return ["2D Drafting", "3D Modelling", "Technical Drawing", "Dimensioning", "Layers & Annotations", "Engineering Documentation"].map((x, i) => `<div class="skill-item"><span>0${i + 1}</span>${x}</div>`).join("");
}
function testimonials() {
  return [
    ["The drawing exercises helped me understand layers and dimensions at my own pace.", "Aarav M.", "Fictional demo learner"],
    ["I enjoyed turning the basics into a small floor-plan project. The steps felt clear.", "Diya R.", "Fictional demo learner"],
    ["The practice-first format made technical drawings feel less intimidating.", "Kabir S.", "Fictional demo learner"]
  ].map(item => `<article class="quote-card"><div class="quote-stars" aria-label="Illustrative five-star rating">★★★★★</div><blockquote>“${item[0]}”</blockquote><div class="quote-person"><div class="avatar" aria-hidden="true">${item[1].slice(0, 1)}</div><div><strong>${item[1]}</strong><span>${item[2]}</span></div></div></article>`).join("");
}

function renderCourses() {
  return `${pageBanner("Explore Our Courses", "Fictional demo course outlines in CAD drafting, modelling and technical documentation.", "Courses")}
  <section class="section"><div class="container">${heading("Illustrative course catalogue", "Find a learning path", "Course levels and durations are sample information only. Choose a course to explore its demo outline.")}<div class="course-grid">${courses.map(courseCard).join("")}</div></div></section>
  <section class="section section-white"><div class="container">${heading("Learn through practice", "A consistent approach across every course")}<div class="feature-grid">${featureCards().slice(0, 3).join("")}</div></div></section>${cta()}`;
}

function renderAbout() {
  return `${pageBanner("About Us", "A fictional institute concept built around practical learning, clear instruction and design fundamentals.", "About")}
    <section class="section section-white"><div class="container about-grid"><div class="image-stack">${image("institute-about", "Illustration of a technical training studio")}<div class="image-note"><strong>Practice first</strong><span>Learn the why, then draw it yourself.</span></div></div><div class="about-copy"><span class="eyebrow">Our learning philosophy</span><h2>Building Technical Skills Through Practical Learning</h2><p>Auto CAD Training Institute is a fictional demo institute based in India. We imagine a welcoming space where learners can develop technical drawing skills with thoughtful instruction and plenty of practice.</p><p>Our teaching approach begins with the fundamentals, builds familiarity with drafting tools, and brings lessons to life through scoped exercises and student projects.</p><p>Each illustrative course is organized into manageable modules, combining demonstrations, guided practice, feedback and a final skill review.</p><ul class="check-list"><li>Student-focused instruction for different starting points</li><li>Practical exercises paired with drawing concepts</li><li>Architectural, civil and mechanical drafting examples</li><li>Fictional learning content for demonstration purposes</li></ul></div></div></section>
    <section class="section section-white"><div class="container">${heading("A look inside", "The learning environment", "Fictional classroom and training scenes created for this institute demo.")}<div class="course-grid">${[
      ["autocad-classroom", "Guided classroom practice"],
      ["computer-lab", "A dedicated computer lab"],
      ["student-learning", "Independent student learning"],
      ["instructor-training", "Supportive instructor guidance"]
    ].map(([src, title]) => `<article class="course-card">${image(src, title)}<div class="course-body"><h3>${title}</h3><p>Illustrative training environment</p></div></article>`).join("")}</div></div></section>
    <section class="section"><div class="container">${heading("What guides us", "A supportive place to build your skills")}<div class="feature-grid">${featureCards().join("")}</div></div></section>${cta()}`;
}

function renderProjects() {
  return `${pageBanner("Student Project Gallery", "Explore fictional student demo drawings and models made to illustrate hands-on course practice.", "Student Projects")}
  <section class="section"><div class="container"><div class="demo-note">All projects and learner work are fictional demonstrations</div><div class="filter-row" role="group" aria-label="Filter projects">${["All", ...new Set(projects.map(p => p.category))].map((c, i) => `<button class="filter-btn" type="button" data-filter="${c}" aria-pressed="${i === 0 ? "true" : "false"}">${c}</button>`).join("")}</div><div class="project-grid">${projects.map(projectCard).join("")}</div></div></section>${cta()}`;
}

function renderFaq() {
  return `${pageBanner("Frequently Asked Questions", "A quick guide to the illustrative courses and learning approach shown on this demo website.", "FAQ")}
  <section class="section"><div class="container" style="max-width:820px"><div class="demo-note">All answers are fictional demo information</div>${faqMarkup()}</div></section>${cta("Have another question?", "Send a demo enquiry and explore an illustrative course outline.")}`;
}

function renderMethodology() {
  return `${pageBanner("Training Methodology", "A practical, step-by-step learning framework that moves from CAD fundamentals to a completed demo drawing.", "Training Methodology")}
  <section class="section section-dark"><div class="container"><span class="eyebrow">A clear path from basics to practice</span><h2 style="margin-top:12px">Five steps to build confidence</h2><p style="max-width:640px;margin-top:14px;color:#c4d2de">This fictional learning sequence is designed to make technical drafting approachable through explanation, practice and reflection.</p><div class="steps">${methodSteps()}</div></div></section>
  <section class="section"><div class="container">${heading("Learn the essentials", "Skills you will develop", "Sample course topics are adapted to each learning path.")}<div class="skills-grid">${skills()}</div></div></section>
  <section class="section section-white"><div class="container about-grid"><div class="about-copy"><span class="eyebrow">Practice that connects</span><h2>From guided exercise to a finished drawing</h2><p class="muted">Learners first become comfortable with the workspace, then use common drafting commands to produce purposeful technical drawings. Each demo project provides an opportunity to apply core skills, check accuracy and present work clearly.</p><ul class="check-list"><li>Short demonstrations followed by learner-led practice</li><li>Drawing conventions made clear through examples</li><li>Review and feedback built into the sample workflow</li></ul></div><div>${image("technical-training", "Technical training illustration")}</div></div></section>${cta()}`;
}

function renderCourseDetail(course) {
  return `${pageBanner(course.title, course.description, course.title)}
  <section class="section"><div class="container detail-layout"><article class="detail-main"><div class="demo-note">Illustrative course information · fictional demo</div><h2>Course overview</h2><p>This sample ${course.title.toLowerCase()} outline introduces key concepts through a sequence of guided explanations, drawing exercises and an illustrative final project. Content is provided for demonstration purposes only.</p><p>Course structure, duration, prerequisites and project details shown here are fictional examples and do not represent a real enrollment or professional qualification.</p>${image(course.image, `${course.title} sample drawing`, "detail-image")}<h3>Learning objectives</h3><ul class="check-list"><li>Navigate relevant drafting tools and drawing settings</li><li>Apply drawing conventions and organize work clearly</li><li>Create and annotate a sample technical drawing</li><li>Review a project and present the final sheet</li></ul><h3>Illustrative course modules</h3><div class="module-list">${course.modules.map((m, i) => `<div class="module"><b>0${i + 1}</b><span>${m}</span></div>`).join("")}</div><h3>Sample project</h3><p>${course.project} Students can use a project like this to practice the concepts introduced in a demo course.</p></article>
  <aside class="detail-aside"><h3>Course at a glance</h3><p><strong>Duration:</strong> ${course.duration} (illustrative)</p><p><strong>Level:</strong> ${course.level} (sample)</p><p><strong>Suitable for:</strong> ${course.level === "Beginner" ? "New learners, students and anyone curious about technical drafting." : "Learners with foundational drawing experience."}</p><p><strong>Learning mode:</strong> Classroom and online are illustrative options.</p><ul class="check-list"><li>Guided practice exercises</li><li>Sample project work</li><li>Drawing and documentation skills</li></ul><a class="btn" href="enquire.html?course=${encodeURIComponent(course.title)}">Enquire About This Course →</a><p style="margin-top:15px">All information on this page is fictional demo content.</p></aside></div></section>
  <section class="section section-white"><div class="container">${heading("You might also like", "Explore other learning paths")}<div class="course-grid">${courses.filter(c => c.title !== course.title).slice(0, 4).map(courseCard).join("")}</div></div></section>${cta()}`;
}

function renderContact(isEnquiry) {
  const title = isEnquiry ? "Enquire About Courses" : "Contact Us";
  const intro = isEnquiry ? "Tell us what you are interested in. This demo form validates in your browser and does not send or store your information." : "Get in touch using the fictional demo contact details below, or send a sample course enquiry.";
  return `${pageBanner(title, intro, title)}
  <section class="section"><div class="container contact-grid"><div><span class="eyebrow">${isEnquiry ? "Your learning journey" : "We are here to help"}</span><h2 style="margin:12px 0">Let’s talk about what you’d like to learn.</h2><p class="muted">Auto CAD Training Institute is fictional. Address, phone and email below are dummy details for this website demonstration.</p><div class="contact-details"><div class="contact-row"><div class="contact-icon" aria-hidden="true">⌖</div><div><strong>Demo address</strong><span>42 Blueprint Lane, Demo District, Bengaluru, India</span></div></div><div class="contact-row"><div class="contact-icon" aria-hidden="true">P</div><div><strong>Dummy phone</strong><a href="tel:+910000000000">+91 00000 00000</a></div></div><div class="contact-row"><div class="contact-icon" aria-hidden="true">@</div><div><strong>Demo email</strong><a href="mailto:hello@example.com">hello@example.com</a></div></div><div class="contact-row"><div class="contact-icon" aria-hidden="true">◷</div><div><strong>Illustrative hours</strong><span>Monday–Saturday, 9:00 am–6:00 pm IST</span></div></div></div></div><div class="form-panel"><h2>Course enquiry form</h2><p>Fields marked * are required. No information is transmitted or stored.</p>${formMarkup()}</div></div></section>`;
}

function renderGenericCourse() {
  const requested = new URLSearchParams(location.search).get("course");
  const course = courses.find(c => c.title.toLowerCase() === (requested || "").toLowerCase()) || courses[5];
  return renderCourseDetail(course);
}

const pageRenderers = {
  home: renderHome,
  about: renderAbout,
  courses: renderCourses,
  "autocad-2d": () => renderCourseDetail(courses[0]),
  "autocad-3d": () => renderCourseDetail(courses[1]),
  "civil-cad": () => renderCourseDetail(courses[2]),
  "mechanical-cad": () => renderCourseDetail(courses[3]),
  "architectural-drafting": () => renderCourseDetail(courses[4]),
  projects: renderProjects,
  "course-details": renderGenericCourse,
  methodology: renderMethodology,
  contact: () => renderContact(false),
  enquire: () => renderContact(true),
  faq: renderFaq
};

function renderHeader() {
  const nav = [["Home", "index.html", "home"], ["Courses", "courses.html", "courses"], ["About", "about.html", "about"], ["Student Projects", "student-projects.html", "projects"], ["Contact", "contact.html", "contact"]];
  const current = page === "enquire" ? "contact" : page;
  document.querySelector("#site-header").innerHTML = `
    <header class="site-header"><div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="Auto CAD Training Institute home"><span class="brand-mark" aria-hidden="true">CAD</span><span class="brand-name">Auto CAD Training Institute</span></a>
      <nav class="main-nav" id="primary-navigation" aria-label="Main navigation">${nav.map(([label, href, id]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
      <div class="nav-actions"><a class="btn" href="enquire.html">Enquire Now <span aria-hidden="true">↗</span></a><button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="primary-navigation" aria-expanded="false"><span></span><span></span><span></span></button></div>
    </div></header>`;
}

function renderFooter() {
  document.querySelector("#site-footer").innerHTML = `
  <a class="whatsapp-float" href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" aria-label="Enquire About Courses on WhatsApp (fictional demo number)"><span class="wa-tooltip">Enquire About Courses</span><svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .6C7.6.6.7 7.4.7 15.8c0 2.7.7 5.3 2.1 7.6L.5 31.4l8.2-2.2a15.4 15.4 0 0 0 7.3 1.8h.1c8.4 0 15.2-6.8 15.2-15.2 0-4.1-1.6-7.9-4.5-10.8A15 15 0 0 0 16 .6zm0 27.8h-.1a12.7 12.7 0 0 1-6.4-1.7l-.5-.3-4.8 1.3 1.3-4.7-.3-.5a12.6 12.6 0 0 1-1.9-6.7C3.3 8.8 9 3.2 16 3.2c3.4 0 6.6 1.3 9 3.7a12.5 12.5 0 0 1 3.7 8.9c0 7-5.7 12.6-12.7 12.6zm7-9.4c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2s-.9 1.2-1.1 1.5c-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7l-1.1-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.6 4 6.3 5.6.9.4 1.6.7 2.1.8.9.3 1.7.3 2.3.2.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4z"/></svg></a>
  <footer class="site-footer"><div class="container"><div class="footer-grid">
    <div><a class="brand footer-brand" href="index.html"><span class="brand-mark" aria-hidden="true">CAD</span><span class="brand-name">Auto CAD Training Institute</span></a><p class="footer-about">A fictional technical training institute concept focused on practical CAD drafting, design fundamentals and student learning.</p><div class="footer-socials"><a href="https://www.instagram.com/" aria-label="Instagram demo link" rel="noopener noreferrer" target="_blank">IG</a><a href="https://www.linkedin.com/" aria-label="LinkedIn demo link" rel="noopener noreferrer" target="_blank">in</a><a href="https://www.youtube.com/" aria-label="YouTube demo link" rel="noopener noreferrer" target="_blank">YT</a></div></div>
    <div class="footer-col"><h3>Explore</h3><div class="footer-links"><a href="courses.html">All Courses</a><a href="autocad-2d.html">AutoCAD 2D Drafting</a><a href="autocad-3d.html">AutoCAD 3D Modelling</a><a href="civil-cad.html">Civil CAD Drafting</a><a href="mechanical-cad.html">Mechanical CAD Drafting</a><a href="architectural-drafting.html">Architectural Drafting</a></div></div>
    <div class="footer-col"><h3>Institute</h3><div class="footer-links"><a href="about.html">About Us</a><a href="student-projects.html">Student Projects</a><a href="training-methodology.html">Training Methodology</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="enquire.html">Enquire Now</a></div></div>
    <div class="footer-col"><h3>Demo contact</h3><div class="footer-links"><span>42 Blueprint Lane, Demo District, Bengaluru, India</span><a href="tel:+910000000000">+91 00000 00000</a><a href="mailto:hello@example.com">hello@example.com</a><span>All contact details are fictional</span></div></div>
  </div><div class="footer-bottom"><span>© <span class="current-year"></span> Auto CAD Training Institute</span><span>Fictional demo website · Not affiliated with a software vendor</span></div></div></footer>`;
}

renderHeader();
main.innerHTML = (pageRenderers[page] || pageRenderers.home)();
renderFooter();
if (page === "course-details") {
  const requested = new URLSearchParams(location.search).get("course");
  const selectedCourse = courses.find(course => course.title.toLowerCase() === (requested || "").toLowerCase()) || courses[5];
  document.title = `${selectedCourse.title} | Auto CAD Training Institute`;
}
document.querySelectorAll(".current-year").forEach(el => { el.textContent = new Date().getFullYear(); });

const header = document.querySelector(".site-header");
const updateHeaderShadow = () => header.classList.toggle("scrolled", window.scrollY > 4);
updateHeaderShadow();
window.addEventListener("scroll", updateHeaderShadow, { passive: true });

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("nav-open");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") menuToggle.click();
});

document.querySelectorAll(".enquiry-form").forEach(form => {
  const params = new URLSearchParams(location.search);
  const courseSelect = form.querySelector("#course");
  const requestedCourse = params.get("course");
  if (requestedCourse && courseSelect && [...courseSelect.options].some(option => option.value === requestedCourse)) courseSelect.value = requestedCourse;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    if (!form.reportValidity()) {
      status.textContent = "Please check the highlighted fields and try again.";
      const invalid = form.querySelector(":invalid");
      if (invalid) invalid.focus();
      return;
    }
    status.textContent = "Thanks! Your demo enquiry has been validated in this browser. No information was sent or stored.";
    form.reset();
  });
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = selected !== "All" && card.dataset.category !== selected;
    });
  });
});

if (page === "projects" || page === "home") {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Student project image viewer");
  lightbox.innerHTML = `<div class="lightbox-inner"><button class="lightbox-close" type="button" aria-label="Close image viewer">×</button><button class="lightbox-control lightbox-prev" type="button" aria-label="Previous image">‹</button><img src="${imagePath("floor-plan-drawing")}" alt="Project preview"><button class="lightbox-control lightbox-next" type="button" aria-label="Next image">›</button><p class="lightbox-caption"></p></div>`;
  document.body.append(lightbox);
  const lightboxImage = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  let activeProject = 0;
  let returnFocus = null;
  const showProject = index => {
    activeProject = (index + projects.length) % projects.length;
    const item = projects[activeProject];
    lightboxImage.src = imagePath(item.image);
    lightboxImage.alt = item.title;
    caption.textContent = `${item.title} — ${item.description} (fictional demo)`;
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (returnFocus) returnFocus.focus();
  };
  document.querySelectorAll("[data-project-index]").forEach(button => {
    button.addEventListener("click", () => {
      returnFocus = button;
      showProject(Number(button.dataset.projectIndex));
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close").focus();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showProject(activeProject - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showProject(activeProject + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showProject(activeProject - 1);
    if (event.key === "ArrowRight") showProject(activeProject + 1);
  });
}

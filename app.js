// The application uses React's native element API so it can be hosted as
// plain HTML, CSS and JavaScript without a bundler or external CDN.
const h = React.createElement;

function Header() {
    const links = [
        ["About", "#about"], ["Experience", "#experience"],
        ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]
    ];
    const [menuOpen, setMenuOpen] = React.useState(false);

    return h("header", { className: "header" },
        h("div", { className: "container navigation" },
            h("a", { className: "brand", href: "#home", onClick: () => setMenuOpen(false) },
                h("span", { className: "brand-mark", "aria-hidden": "true" }, "AR"),
                h("span", null, profile.name)
            ),
            h("button", {
                className: "menu-toggle", type: "button",
                "aria-expanded": menuOpen, "aria-controls": "site-navigation",
                onClick: () => setMenuOpen(open => !open)
            }, menuOpen ? "Close" : "Menu"),
            h("nav", {
                id: "site-navigation", className: "nav-links" + (menuOpen ? " is-open" : ""),
                "aria-label": "Main navigation"
            }, links.map(([label, href]) => h("a", {
                key: href, href, onClick: () => setMenuOpen(false)
            }, label)))
        )
    );
}

function Hero() {
    return h("section", { className: "hero", id: "home", "aria-labelledby": "hero-name" },
        h("div", { className: "container hero-layout" },
            h("div", { className: "hero-copy" },
                h("p", { className: "eyebrow" }, "M.Sc. Computer Science"),
                h("h1", { id: "hero-name" }, "Athithyaa", h("br"), "Ramesh"),
                h("p", { className: "headline" }, profile.headline),
                h("p", { className: "hero-description" }, profile.introduction),
                h("div", { className: "hero-actions" },
                    h("a", { className: "button primary", href: "#experience" }, "Explore my experience"),
                    h("a", { className: "button secondary", href: "#contact" }, "Get in touch")
                ),
                h("div", { className: "hero-links" },
                    h("a", { href: profile.linkedin, target: "_blank", rel: "noopener noreferrer" }, "LinkedIn")
                )
            ),
            h("aside", { className: "overview-panel", "aria-labelledby": "overview-heading" },
                h("h2", { id: "overview-heading" }, "Core skills"),
                h("div", { className: "overview-grid" },
                    coreSkills.map(group => h("div", { className: "overview-group", key: group.title },
                        h("h3", null, group.title),
                        h("p", null, group.items.join(" · "))
                    ))
                ),
                h("a", { className: "overview-link", href: "#skills" }, "View all skills")
            )
        )
    );
}

// Shared section component keeps spacing and headings consistent.
function Section({ id, title, description, children, className = "" }) {
    return h("section", { id, className: "section " + className, "aria-labelledby": id + "-heading" },
        h("div", { className: "section-heading" },
            h("h2", { id: id + "-heading" }, title),
            description ? h("p", null, description) : null
        ),
        children
    );
}

function Tags({ items, label }) {
    return h("ul", { className: "tags", "aria-label": label || "Technologies" },
        items.map(item => h("li", { key: item }, item))
    );
}

function About() {
    return h(Section, { id: "about", title: "About me", className: "about-section" },
        h("div", { className: "about-grid" },
            h("div", null,
                h("p", null, "I completed my Master's in Computer Science at Lakehead University in Canada and my Bachelor's in Information Technology at Puducherry Technological University in India."),
                h("p", null, profile.objective)
            ),
            h("div", { className: "about-focus" },
                h("h3", null, "My areas of work"),
                h("ul", null,
                    h("li", null, h("strong", null, "Software development"), h("span", null, "Full-stack web applications and databases")),
                    h("li", null, h("strong", null, "Digital marketing"), h("span", null, "E-commerce, campaign performance and analytics")),
                    h("li", null, h("strong", null, "AI & data science"), h("span", null, "Machine learning, deep learning and NLP"))
                )
            )
        )
    );
}

function ExperienceCard({ job }) {
    return h("article", { className: "experience-card " + job.color },
        h("div", { className: "experience-summary" },
            h("span", { className: "category-label" }, job.category),
            h("h3", null, job.company),
            h("p", { className: "experience-role" }, job.role),
            h("p", { className: "experience-location" }, job.location + " · " + job.type),
            h("p", { className: "experience-date" }, job.period)
        ),
        h("div", { className: "experience-description" },
            h("p", { className: "job-summary" }, job.summary),
            h("ul", { className: "bullet-list" }, job.points.map(point => h("li", { key: point }, point))),
            h(Tags, { items: job.tools, label: "Skills used" })
        )
    );
}

function Experience() {
    return h(Section, { id: "experience", title: "Professional experience" },
        h("div", { className: "experience-list" },
            experience.map(job => h(ExperienceCard, { key: job.company, job }))
        )
    );
}

function ProjectCard({ project }) {
    return h("article", { className: "project-card " + (project.category === "AI / ML" ? "ai-project" : "web-project") },
        h("div", { className: "project-meta" },
            h("span", { className: "category-label" }, project.category),
            h("span", { className: "project-date" }, project.period)
        ),
        h("h3", null, project.title),
        h("p", { className: "project-description" }, project.description),
        h("ul", { className: "bullet-list project-points" },
            project.points.map(point => h("li", { key: point }, point))
        ),
        h(Tags, { items: project.technologies })
    );
}

function Projects() {
    const [filter, setFilter] = React.useState("All projects");
    const filters = ["All projects", "AI / ML", "Web development"];
    const visibleProjects = filter === "All projects" ? projects : projects.filter(project => project.category === filter);

    return h(Section, { id: "projects", title: "Academic projects", description: "Applications and machine learning projects developed during my studies." },
        h("div", { className: "project-filters", role: "group", "aria-label": "Filter academic projects" },
            filters.map(item => h("button", {
                type: "button", key: item, className: filter === item ? "selected" : "",
                onClick: () => setFilter(item), "aria-pressed": filter === item
            }, item))
        ),
        h("div", { className: "project-grid", "aria-live": "polite" },
            visibleProjects.map(project => h(ProjectCard, { key: project.title, project }))
        )
    );
}

function SkillPanel({ title, groups, type }) {
    return h("article", { className: "skill-panel " + type },
        h("h3", null, title),
        h("div", { className: "skill-groups" },
            groups.map(group => h("div", { className: "skill-group", key: group.title },
                h("h4", null, group.title),
                h(Tags, { items: group.items, label: group.title })
            ))
        )
    );
}

function Skills() {
    return h(Section, { id: "skills", title: "Skills & tools", description: "A combination of technical knowledge and hands-on marketing experience." },
        h("div", { className: "skills-layout" },
            h(SkillPanel, { title: "Technical skills", groups: technicalSkills, type: "technical-panel" }),
            h(SkillPanel, { title: "Marketing & e-commerce", groups: marketingSkills, type: "marketing-panel" })
        )
    );
}

function Education() {
    return h(Section, { id: "education", title: "Education" },
        h("div", { className: "education-grid" },
            education.map(item => h("article", { className: "education-card", key: item.degree },
                h("span", { className: "education-date" }, item.period),
                h("h3", null, item.degree),
                h("p", { className: "university" }, item.university),
                h("p", null, item.location)
            ))
        )
    );
}

function Contact() {
    return h("section", { className: "contact-section", id: "contact", "aria-labelledby": "contact-heading" },
        h("div", { className: "contact-copy" },
            h("h2", { id: "contact-heading" }, "Let's connect."),
            h("p", null, "I'm open to professional opportunities and collaborations across technology and digital marketing."),
            h("a", { className: "button contact-button", href: "mailto:" + profile.email }, "Email me")
        ),
        h("div", { className: "contact-details" },
            h("div", null, h("span", null, "Email"), h("a", { href: "mailto:" + profile.email }, profile.email)),
            h("div", null, h("span", null, "Phone"), h("a", { href: "tel:" + profile.phoneLink }, profile.phone)),
            h("div", null, h("span", null, "Profiles"),
                h("div", { className: "contact-social" },
                    h("a", { href: profile.linkedin, target: "_blank", rel: "noopener noreferrer" }, "LinkedIn")
                )
            )
        )
    );
}

function Footer() {
    return h("footer", { className: "footer" },
        h("div", { className: "container footer-inner" },
            h("p", null, "© " + new Date().getFullYear() + " " + profile.name),
            h("a", { href: "#home" }, "Back to top")
        )
    );
}

function App() {
    return h(React.Fragment, null,
        h("a", { className: "skip-link", href: "#main" }, "Skip to content"),
        h(Header),
        h("main", { id: "main" }, h(Hero),
            h("div", { className: "container content" },
                h(About), h(Experience), h(Projects), h(Skills), h(Education), h(Contact)
            )
        ),
        h(Footer)
    );
}

// Mount the portfolio.
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
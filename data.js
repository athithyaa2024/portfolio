// Keep résumé information here so content changes do not require layout changes.
const profile = {
    name: "Athithyaa Ramesh",
    headline: "Software Development · Digital Marketing · AI/ML",
    email: "athithyaa2024@gmail.com",
    phone: "+1 (807) 355-0047",
    phoneLink: "+18073550047",
    linkedin: "https://www.linkedin.com/in/athithyaa121/",
    introduction: "I'm a Computer Science postgraduate with experience in software development, machine learning and digital marketing. I enjoy building useful applications, working with data and improving digital experiences.",
    objective: "I'm seeking opportunities in software development, data science and AI/ML where I can apply my academic and project experience. I also bring practical experience in e-commerce, marketing and analytics. I'm eager to learn, contribute to a collaborative team and grow with an organization that values innovation and technical excellence."
};

// A compact cross-disciplinary overview for the homepage.
const coreSkills = [
    { title: "Software development", items: ["React", "JavaScript", "HTML/CSS", "Node.js", "PHP", "SQL"] },
    { title: "Digital marketing & e-commerce", items: ["Shopify", "WordPress", "SEO", "Email & social media marketing", "Google Analytics"] },
    { title: "Developer tools", items: ["Git", "GitHub", "Postman", "VS Code", "SSMS"] },
    { title: "AI & data science", items: ["Python", "Machine learning", "CNN", "NLP", "Data visualization"] }
];

const experience = [
    {
        company: "Wildly Canadian",
        role: "Digital Marketing & E-commerce Specialist",
        type: "Part-time",
        location: "Thunder Bay, Canada",
        period: "February 2025 – March 2026",
        category: "Marketing & e-commerce",
        color: "marketing",
        summary: "Worked on the online store, digital campaigns and growth initiatives, combining website improvements with marketing and performance analysis.",
        points: [
            "Redesigned and rebranded the Shopify website, improving navigation, visual consistency and user experience.",
            "Increased website sessions by 249% and sales by 300% in May 2025, year over year, through email, social media and SEO campaigns.",
            "Analyzed traffic and conversion data in Google Analytics to identify trends and make data-driven marketing decisions.",
            "Opened a new B2B revenue channel by listing the store on a wholesale marketplace.",
            "Produced and edited 1,000+ product photos to maintain brand consistency across the online store."
        ],
        tools: ["Shopify", "Google Analytics", "Email marketing", "SEO", "Social media", "B2B wholesale"]
    },
    {
        company: "Rane Madras Limited",
        role: "Full Stack Developer Intern",
        type: "Internship",
        location: "India",
        period: "December 2021 – February 2022",
        category: "Software development",
        color: "software",
        summary: "Designed and developed the Information System (IS) Service and Management website.",
        points: [
            "Built an internal information system to streamline asset tracking and ticket resolution workflows across departments.",
            "Implemented a full-stack architecture using React.js for the frontend, Node.js for the backend and SQL for data management, ensuring responsive interfaces and reliable data handling.",
            "Integrated RESTful APIs to enable communication between frontend and backend components, supporting real-time updates, efficient ticket processing and scalable service management."
        ],
        tools: ["React.js", "Node.js", "SQL", "RESTful APIs"]
    }
];

const projects = [
    {
        title: "Sentiment Analysis & Abstractive Summarization",
        category: "AI / ML",
        period: "December 2024 – April 2025",
        description: "Built an NLP pipeline to classify sentiment and produce concise, readable summaries of social media content.",
        points: [
            "Used LSTM and BiLSTM models with contextual word embeddings for sentiment classification.",
            "Designed an encoder-decoder model with attention for abstractive text summarization."
        ],
        technologies: ["Python", "LSTM", "BiLSTM", "Attention"]
    },
    {
        title: "Wildfire Damage Prediction",
        category: "AI / ML",
        period: "May – July 2024",
        description: "Predicted wildfire damage severity using large geospatial and environmental datasets to support risk assessment.",
        points: [
            "Built a TabNet model and engineered and preprocessed input features to improve prediction reliability.",
            "Contributed to risk analysis models for emergency planning and real-time decision-making support for disaster response teams."
        ],
        technologies: ["Python", "TabNet", "Feature engineering"]
    },
    {
        title: "FAB Cards – Flashcard E-Learning Website",
        category: "Web development",
        period: "August – December 2023",
        description: "Developed a full-stack flashcard learning platform where learners can review topics and track their progress.",
        points: [
            "Implemented personalized user accounts and dynamic progress tracking to help learners revisit weak areas and maintain learning continuity.",
            "Built quiz and assessment modules that provide instant feedback."
        ],
        technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"]
    }
];

// The technical list follows the résumé's skill categories; project technologies
// and marketing practices are listed in their relevant experience as well.
const technicalSkills = [
    { title: "Languages", items: ["Python", "JavaScript", "SQL"] },
    { title: "Web technologies", items: ["HTML", "CSS", "React", "Node.js", "PHP", "REST APIs"] },
    { title: "ML & data science", items: ["Deep learning (CNN)", "NLP", "Data visualization"] },
    { title: "Databases", items: ["MySQL", "Oracle", "Microsoft SQL Server"] },
    { title: "Cloud", items: ["AWS"] },
    { title: "Developer tools", items: ["VS Code", "Postman", "Git", "GitHub", "SQL Server Management Studio (SSMS)"] }
];

const marketingSkills = [
    { title: "E-commerce & websites", items: ["Shopify", "WordPress", "Website redesign", "Brand consistency"] },
    { title: "Campaigns", items: ["Email marketing", "Social media marketing", "SEO"] },
    { title: "Analytics", items: ["Google Analytics", "Traffic analysis", "Conversion analysis"] },
    { title: "Growth & creative", items: ["B2B wholesale marketplace", "Product photography", "Photo editing"] }
];

const education = [
    {
        degree: "Master of Science — Computer Science",
        university: "Lakehead University",
        location: "Thunder Bay, Ontario, Canada",
        period: "2024 – 2025"
    },
    {
        degree: "Bachelor of Technology — Information Technology",
        university: "Puducherry Technological University",
        location: "Puducherry, India",
        period: "2020 – 2024"
    }
];
import { LinkPreview } from "@/components/LinkPreview";

const person = {
    firstName: 'Dharmik',
    lastName: 'Gohil',
    get name() {
        return `${this.firstName} ${this.lastName}`;
    },
    role: 'AI Product Engineer at Avesta Labs',
    avatar: '/images/avatar.png',
    location: 'Ahmedabad, Gujarat, India',
    languages: ['English', 'Hindi', 'Gujarati']
}

const contact = {
    display: true,
    title: <>Let&apos;s talk</>,
    description: <>I&apos;m always happy to connect with engineers, researchers and founders building ambitious AI products. Send a note and I&apos;ll get back to you.</>,
    email: 'mail@dharmikgohil.com'
}

const social = [
    {
        name: 'GitHub',
        icon: 'github',
        link: 'https://github.com/dharmikgohil',
    },
    {
        name: 'LinkedIn',
        icon: 'linkedin',
        link: 'https://linkedin.com/in/dharmikgohil',
    },
    {
        name: 'LeetCode',
        icon: 'leetcode',
        link: 'https://leetcode.com/dharmikgohil',
    },
    {
        name: 'Medium',
        icon: 'medium',
        link: 'https://medium.com/@dharmikgohil',
    },
    {
        name: 'Email',
        icon: 'email',
        link: 'mailto:mail@dharmikgohil.com',
    },
    {
        name: 'Twitter',
        icon: 'x',
        link: 'https://x.com/dharmikgohil_',
    },
]

const home = {
    label: 'Home',
    title: `${person.name} | AI Product Engineer`,
    description: `Dharmik Gohil, AI Product Engineer at Avesta Labs. I build agentic AI systems businesses can rely on in production: agentic RAG, multi-agent workflows and evaluation. Co-built IngestIQ.ai.`,
    headline: <>AI Engineer</>,
    subline: <>I build <LinkPreview url="https://www.ingestiq.ai">IngestIQ.ai</LinkPreview>, a production RAG platform with MCP-based multi-agent workflows, and work on GenAI applications, LLMOps and evaluation at <LinkPreview url="https://avestalabs.ai">AvestaLabs.ai</LinkPreview></>
}

const about = {
    label: 'About',
    title: 'About me',
    description: `Meet ${person.name}, ${person.role} from Ahmedabad, Gujarat`,
    tableOfContent: {
        display: true,
        subItems: false
    },
    avatar: {
        display: true
    },
    calendar: {
        display: false,
        link: 'https://cal.com/dharmikgohil'
    },
    intro: {
        display: true,
        title: 'Introduction',
        description: <>AI Engineer with hands-on experience building production-grade GenAI applications including RAG systems, multi-agent workflows, Text2SQL pipelines, and LLM fine-tuning. My work spans the full LLMOps lifecycle: model serving, evaluation, monitoring, and deployment on AWS and cloud platforms. I bring a background in data science and machine learning with practical use of PyTorch, HuggingFace and LangChain for building and evaluating AI systems. Currently building IngestIQ.ai, a production RAG platform using MCP-based agent workflows for intelligent document ingestion and semantic retrieval.</>
    },
    work: {
        display: true,
        title: 'Work experience',
        experiences: [
            {
                company: 'AvestaLabs.ai',
                companyUrl: 'https://avestalabs.ai',
                logo: '/images/logos/avestalabs.png',
                timeframe: 'Jul 2025 – Present',
                role: 'AI Engineer, Product & AI Infrastructure',
                location: 'Ahmedabad, Gujarat',
                type: 'Full Time',
                achievements: [
                    <>Co-built IngestIQ.ai, a production-grade RAG platform with a practical multi-agent system that automates document ingestion, embedding, and semantic retrieval using LLMs and LangChain.</>,
                    <>Implemented Model Context Protocol (MCP) to structure agent context, letting LLMs reliably access tools and retrieved data across multi-step pipelines.</>,
                    <>Built a closed-loop agentic pipeline that turns a plain-language idea into requirements, an AI agent, and evaluation, then analyzes failures and self-improves, eliminating 40+ manual test cycles before launch.</>,
                    <>Created a Text2SQL module that lets users query structured data through natural language with automatic SQL generation and validation.</>,
                    <>Engineered a synthetic conversation generator using HuggingFace models to simulate diverse interactions and stress-test agents against edge cases and failure scenarios before production.</>,
                    <>Implemented an LLM-as-a-Judge evaluation module that scores agent performance, surfaces failure patterns, and produces refinement insights, with experiments tracked in MLflow.</>,
                    <>Built a self-refinement loop that autonomously updates agent instructions from evaluation analysis and re-evaluates, measurably improving reliability each iteration.</>,
                    <>Set up LLMOps practices including model deployment pipelines, model serving, monitoring, and evaluation workflows on AWS, and advised internal teams on GenAI adoption.</>
                ],
                techStack: ['AWS', 'Docker', 'Python', 'TypeScript', 'PostgreSQL', 'Vector DBs', 'LangChain', 'HuggingFace', 'MLflow', 'MCP', 'Event-Driven Systems'],
                images: []
            },
            {
                company: 'AvestaHQ.com',
                companyUrl: 'https://avestahq.com',
                logo: '/images/logos/avestahq.png',
                timeframe: 'Apr 2025 – Jul 2025',
                role: 'Backend Software Engineer',
                location: 'Ahmedabad, Gujarat',
                type: 'Full Time',
                achievements: [
                    <>Built serverless ETL pipelines using AWS Lambda and Step Functions to process thousands of records daily with fault-tolerant retry logic.</>,
                    <>Developed data processing workflows with pandas and Python to transform and validate large datasets before indexing.</>,
                    <>Designed database schemas and implemented layered architecture with TDD for production code quality and security.</>,
                    <>Developed Elasticsearch indexing workflows for enterprise-grade search infrastructure.</>,
                    <>Ran internal demos and presented pipeline architecture and data flow to both technical and non-technical stakeholders.</>
                ],
                techStack: ['AWS Lambda', 'Step Functions', 'MySQL', 'Elasticsearch', 'Python', 'TypeScript', 'pandas'],
                images: []
            },
            {
                company: 'AvestaHQ.com',
                companyUrl: 'https://avestahq.com',
                logo: '/images/logos/avestahq.png',
                timeframe: 'Jul 2024 – Apr 2025',
                role: 'Software Engineer Intern',
                location: 'Ahmedabad, Gujarat',
                type: 'Internship',
                achievements: [
                    <>Developed enterprise-grade REST APIs using Node.js and Express.js following OOP and TDD practices.</>,
                    <>Built machine learning feature extraction scripts using scikit-learn and PyTorch for internal tooling and data classification tasks.</>,
                    <>Worked with AWS services, MySQL, and Elasticsearch, and implemented unit, integration, and E2E tests for production readiness.</>,
                    <>Adopted agentic coding tools (Cursor, GitHub Copilot, Windsurf) to improve delivery speed while maintaining code quality standards.</>
                ],
                techStack: ['Node.js', 'Express.js', 'MySQL', 'AWS', 'Elasticsearch', 'scikit-learn', 'PyTorch', 'OOP', 'TDD'],
                images: []
            }
        ]
    },
    studies: {
        display: true,
        title: 'Education',
        institutions: [
            {
                name: 'Vishwakarma Government Engineering College',
                logo: '/images/logos/vgec.png',
                url: 'https://www.vgecg.ac.in',
                degree: "Bachelor's of Engineering, Computer Engineering",
                timeframe: 'Jun 2020 - Jul 2024',
                description: <>CGPA: 8.37/10. Relevant coursework: Machine Learning, Data Science, Distributed Systems, Database Systems, and Algorithms.</>,
            },
            {
                name: 'Shree Swaminarayan Gurukul, Taravada, Amreli',
                degree: '12th Science (GSHEB)',
                timeframe: 'Mar 2020',
                description: <></>,
            },
            {
                name: 'Shree Swaminarayan Gurukul, Taravada, Amreli',
                degree: '10th Standard (GSEB)',
                timeframe: 'Mar 2018',
                description: <></>,
            }
        ]
    },
    technical: {
        display: true,
        title: 'Technical skills',
        skills: [
            {
                title: 'GenAI & LLMOps',
                description: <>RAG Systems, Multi-Agent Systems, Text2SQL, LLM Fine-tuning, Model Serving & Deployment, Prompt & Context Engineering, LLM-as-a-Judge, Agent Workflows, MCP, Semantic Search</>,
                images: []
            },
            {
                title: 'ML & Data Science',
                description: <>PyTorch, pandas, scikit-learn, HuggingFace, LangChain, MLflow, Vector Databases</>,
                images: []
            },
            {
                title: 'Cloud & Infrastructure',
                description: <>AWS, Azure, GCP, Databricks, Apache Spark, Docker, Linux, Serverless Architecture, Event-Driven Systems, CI/CD</>,
                images: []
            },
            {
                title: 'Programming',
                description: <>Python, TypeScript, JavaScript, SQL</>,
                images: []
            },
            {
                title: 'Backend & Data',
                description: <>Node.js, Express.js, REST APIs, PostgreSQL, MySQL, Elasticsearch, Vector Databases</>,
                images: []
            },
            {
                title: 'Agentic Dev Tools',
                description: <>Cursor, Claude Code, GitHub Copilot, Windsurf, VS Code</>,
                images: []
            },
            {
                title: 'Engineering Practices',
                description: <>Clean Architecture, OOP, TDD, System Design, Code Quality, AI-assisted SDLC</>,
                images: []
            }
        ]
    },
    certifications: {
        display: true,
        title: 'Achievements',
        items: [
            '2nd Prize Winner at Avesta AI Hackathon - “Kudos Wall”',
            'Solved 300+ LeetCode problems (Max Rating: 1470)',
            'Active technical writer on Medium, publishing on GenAI, RAG systems, and machine learning'
        ]
    },
    challenges: {
        display: true,
        title: 'Technical challenges and solutions',
        cases: [
            {
                title: 'Self-Improving Agent Pipeline',
                description: 'Built a closed-loop agentic system that generates requirements, builds and evaluates an agent, analyzes failures, and self-refines, cutting 40+ manual test cycles before launch.'
            },
            {
                title: 'Reliable Agent Evaluation',
                description: 'Designed synthetic conversation generation and an LLM-as-a-Judge module to stress-test agents against edge cases and surface actionable failure patterns.'
            }
        ]
    },
    learning: {
        display: true,
        title: 'Learning and growth',
        items: [
            'Currently reading: Designing Data-Intensive Applications',
            'Exploring: LLM fine-tuning, LLMOps, multi-agent systems, and model evaluation'
        ]
    },
    professional: {
        display: true,
        title: 'Professional development',
        items: [
            'Architecting production-grade RAG and multi-agent platforms',
            'Building LLMOps pipelines for serving, evaluation, and monitoring',
            'Advising teams on GenAI adoption and agent architecture'
        ]
    }
}

const blog = {
    label: 'Blog',
    title: 'Blog: RAG, AI Agents & System Design',
    description: `Articles by ${person.name}, AI Product Engineer, on building RAG pipelines and AI agents in production, web scraping for RAG, LLM-based chunking, system design and Python for AI engineers.`
}

const work = {
    label: 'Work',
    title: 'AI Engineering Projects',
    description: `Open-source AI engineering projects by ${person.name}: LLM-assisted trading research, a RAG evaluation SDK, an OpenAI- and Anthropic-compatible gateway for Kiro, AI agents paying over UPI and more, all with public source code.`
}

const helpfulStuff = {
    label: 'Helpful Stuff',
    title: 'Helpful Stuff',
    description: `A collection of bookmarks, helpful videos, docs, crash courses, and more by ${person.name}`,
    images: [
        {
            src: '/images/gallery/img-01.jpg',
            alt: 'image',
            orientation: 'vertical'
        },
        {
            src: '/images/gallery/img-02.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-03.jpg',
            alt: 'image',
            orientation: 'vertical'
        },
        {
            src: '/images/gallery/img-04.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-05.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-06.jpg',
            alt: 'image',
            orientation: 'vertical'
        },
        {
            src: '/images/gallery/img-07.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-08.jpg',
            alt: 'image',
            orientation: 'vertical'
        },
        {
            src: '/images/gallery/img-09.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-10.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-11.jpg',
            alt: 'image',
            orientation: 'vertical'
        },
        {
            src: '/images/gallery/img-12.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-13.jpg',
            alt: 'image',
            orientation: 'horizontal'
        },
        {
            src: '/images/gallery/img-14.jpg',
            alt: 'image',
            orientation: 'vertical'
        }
    ]
}

export { person, contact, social, home, about, blog, work, helpfulStuff };

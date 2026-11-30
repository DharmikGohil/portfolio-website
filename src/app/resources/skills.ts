import { FaNodeJs, FaAws, FaDocker, FaLinux, FaPython, FaJava, FaJs, FaGitAlt, FaFigma } from 'react-icons/fa';
import {
    SiTypescript, SiExpress, SiPostgresql, SiMysql, SiElasticsearch, SiRedis, SiOpensearch, SiFastapi,
    SiAwslambda, SiAmazons3, SiAmazonsqs, SiLangchain, SiOpenai, SiAnthropic, SiGooglegemini, SiCplusplus,
    SiGithubactions, SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { TbBrandCSharp } from 'react-icons/tb';
import { IconType } from 'react-icons';

export type Skill = {
    name: string;
    icon?: IconType | string; // string for a custom image path; concepts have no icon
};

// Grouped the way the LinkedIn profile lists the stack.
export const skills: { category: string; items: Skill[] }[] = [
    {
        category: 'Languages',
        items: [
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'Python', icon: FaPython },
            { name: 'JavaScript', icon: FaJs },
            { name: 'SQL' },
            { name: 'Java', icon: FaJava },
            { name: 'C++', icon: SiCplusplus },
            { name: 'C#', icon: TbBrandCSharp },
        ],
    },
    {
        category: 'AI & LLM systems',
        items: [
            { name: 'RAG' },
            { name: 'Agentic workflows' },
            { name: 'AI agents' },
            { name: 'MCP' },
            { name: 'Context engineering' },
            { name: 'Tool calling' },
            { name: 'Structured outputs' },
            { name: 'Semantic & hybrid search' },
            { name: 'LLM evaluation' },
            { name: 'LLM-as-a-judge' },
        ],
    },
    {
        category: 'Models & frameworks',
        items: [
            { name: 'OpenAI', icon: SiOpenai },
            { name: 'Anthropic', icon: SiAnthropic },
            { name: 'Gemini', icon: SiGooglegemini },
            { name: 'LangChain', icon: SiLangchain },
            { name: 'LangGraph' },
        ],
    },
    {
        category: 'Backend',
        items: [
            { name: 'Node.js', icon: FaNodeJs },
            { name: 'Express.js', icon: SiExpress },
            { name: 'FastAPI', icon: SiFastapi },
            { name: 'REST APIs' },
            { name: 'Microservices' },
        ],
    },
    {
        category: 'Cloud & infra',
        items: [
            { name: 'AWS', icon: FaAws },
            { name: 'Lambda', icon: SiAwslambda },
            { name: 'Step Functions' },
            { name: 'S3', icon: SiAmazons3 },
            { name: 'SQS', icon: SiAmazonsqs },
            { name: 'EventBridge' },
            { name: 'Docker', icon: FaDocker },
            { name: 'Linux', icon: FaLinux },
            { name: 'Serverless' },
            { name: 'Event-driven architecture' },
        ],
    },
    {
        category: 'Data & search',
        items: [
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'pgvector' },
            { name: 'MySQL', icon: SiMysql },
            { name: 'OpenSearch', icon: SiOpensearch },
            { name: 'Elasticsearch', icon: SiElasticsearch },
            { name: 'Redis', icon: SiRedis },
        ],
    },
    {
        category: 'Engineering',
        items: [
            { name: 'Distributed systems' },
            { name: 'System design' },
            { name: 'Clean architecture' },
            { name: 'DDD' },
            { name: 'TDD' },
            { name: 'Observability' },
            { name: 'CI/CD', icon: SiGithubactions },
        ],
    },
    {
        category: 'Tools & AI IDEs',
        items: [
            { name: 'Cursor', icon: '/skills/cursor.svg' },
            { name: 'Kiro', icon: '/skills/kiro.svg' },
            { name: 'Antigravity', icon: '/skills/google-antigravity.png' },
            { name: 'VS Code', icon: VscVscode },
            { name: 'Git', icon: FaGitAlt },
            { name: 'Postman', icon: SiPostman },
            { name: 'Figma', icon: FaFigma },
        ],
    },
];

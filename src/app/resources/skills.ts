import { FaNodeJs, FaAws, FaDocker, FaLinux, FaPython, FaJava, FaJs, FaGitAlt, FaFigma } from 'react-icons/fa';
import {
    SiTypescript, SiExpress, SiPostgresql, SiMysql, SiElasticsearch, SiRedis, SiOpensearch, SiFastapi,
    SiAwslambda, SiAmazons3, SiAmazonsqs, SiLangchain, SiOpenai, SiAnthropic, SiGooglegemini, SiCplusplus,
    SiGithubactions, SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { TbBrandCSharp } from 'react-icons/tb';
import { SiServerless } from 'react-icons/si';
import {
    TbActivityHeartbeat, TbAffiliate, TbApi, TbArrowsSplit, TbBolt, TbBoxMultiple, TbBraces, TbBrain, TbChartBar,
    TbDatabaseSearch, TbGavel, TbHexagons, TbRobot, TbSitemap, TbSql, TbStack2, TbTestPipe, TbTool, TbTopologyStar3,
    TbVectorTriangle, TbZoomCode,
} from 'react-icons/tb';
import { LuWorkflow } from 'react-icons/lu';
import type { ComponentType } from 'react';
import { LangGraphIcon, McpIcon } from './brand-icons';

export type Skill = {
    name: string;
    icon: ComponentType<{ size?: number }> | string; // string for a custom image path
    /** The image is drawn in white: darken it on the light theme. */
    whiteMark?: boolean;
};

// Grouped the way the LinkedIn profile lists the stack.
export const skills: { category: string; items: Skill[] }[] = [
    {
        category: 'Languages',
        items: [
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'Python', icon: FaPython },
            { name: 'JavaScript', icon: FaJs },
            { name: 'SQL', icon: TbSql },
            { name: 'Java', icon: FaJava },
            { name: 'C++', icon: SiCplusplus },
            { name: 'C#', icon: TbBrandCSharp },
        ],
    },
    {
        category: 'AI & LLM systems',
        items: [
            { name: 'RAG', icon: TbDatabaseSearch },
            { name: 'Agentic workflows', icon: TbArrowsSplit },
            { name: 'AI agents', icon: TbRobot },
            { name: 'MCP', icon: McpIcon },
            { name: 'Context engineering', icon: TbBrain },
            { name: 'Tool calling', icon: TbTool },
            { name: 'Structured outputs', icon: TbBraces },
            { name: 'Semantic & hybrid search', icon: TbZoomCode },
            { name: 'LLM evaluation', icon: TbChartBar },
            { name: 'LLM-as-a-judge', icon: TbGavel },
        ],
    },
    {
        category: 'Models & frameworks',
        items: [
            { name: 'OpenAI', icon: SiOpenai },
            { name: 'Anthropic', icon: SiAnthropic },
            { name: 'Gemini', icon: SiGooglegemini },
            { name: 'LangChain', icon: SiLangchain },
            { name: 'LangGraph', icon: LangGraphIcon },
        ],
    },
    {
        category: 'Backend',
        items: [
            { name: 'Node.js', icon: FaNodeJs },
            { name: 'Express.js', icon: SiExpress },
            { name: 'FastAPI', icon: SiFastapi },
            { name: 'REST APIs', icon: TbApi },
            { name: 'Microservices', icon: TbBoxMultiple },
        ],
    },
    {
        category: 'Cloud & infra',
        items: [
            { name: 'AWS', icon: FaAws },
            { name: 'Lambda', icon: SiAwslambda },
            { name: 'Step Functions', icon: LuWorkflow },
            { name: 'S3', icon: SiAmazons3 },
            { name: 'SQS', icon: SiAmazonsqs },
            { name: 'EventBridge', icon: TbTopologyStar3 },
            { name: 'Docker', icon: FaDocker },
            { name: 'Linux', icon: FaLinux },
            { name: 'Serverless', icon: SiServerless },
            { name: 'Event-driven architecture', icon: TbBolt },
        ],
    },
    {
        category: 'Data & search',
        items: [
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'pgvector', icon: TbVectorTriangle },
            { name: 'MySQL', icon: SiMysql },
            { name: 'OpenSearch', icon: SiOpensearch },
            { name: 'Elasticsearch', icon: SiElasticsearch },
            { name: 'Redis', icon: SiRedis },
        ],
    },
    {
        category: 'Engineering',
        items: [
            { name: 'Distributed systems', icon: TbAffiliate },
            { name: 'System design', icon: TbSitemap },
            { name: 'Clean architecture', icon: TbStack2 },
            { name: 'DDD', icon: TbHexagons },
            { name: 'TDD', icon: TbTestPipe },
            { name: 'Observability', icon: TbActivityHeartbeat },
            { name: 'CI/CD', icon: SiGithubactions },
        ],
    },
    {
        category: 'Tools & AI IDEs',
        items: [
            { name: 'Cursor', icon: '/skills/cursor.svg', whiteMark: true },
            { name: 'Kiro', icon: '/skills/kiro.svg', whiteMark: true },
            { name: 'Antigravity', icon: '/skills/google-antigravity.png' },
            { name: 'VS Code', icon: VscVscode },
            { name: 'Git', icon: FaGitAlt },
            { name: 'Postman', icon: SiPostman },
            { name: 'Figma', icon: FaFigma },
        ],
    },
];

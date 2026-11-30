// Curated reading, courses and tools. Every link was checked when it was added.
export type Resource = {
    category: string;
    title: string;
    by: string;
    type: 'Guide' | 'Blog' | 'Course' | 'Book' | 'Docs' | 'Tool' | 'Repo' | 'Paper' | 'Video' | 'Newsletter' | 'Playlist';
    description: string;
    link: string;
    pick?: boolean;
};

export const resourceCategories = ["Start here", "LLMs and agents", "RAG and retrieval", "Evals and LLMOps", "ML foundations", "Systems and backend", "Newsletters", "Tools I use", "Listening"] as const;

export const resources: Resource[] = [
    {
        "category": "Start here",
        "title": "Building effective agents",
        "by": "Anthropic",
        "type": "Guide",
        "description": "When to use workflows vs agents, and the handful of patterns that actually ship.",
        "link": "https://www.anthropic.com/engineering/building-effective-agents",
        "pick": true
    },
    {
        "category": "Start here",
        "title": "Your AI product needs evals",
        "by": "Hamel Husain",
        "type": "Blog",
        "description": "The clearest case for evals-first AI development, with a practical loop to follow.",
        "link": "https://hamel.dev/blog/posts/evals/",
        "pick": true
    },
    {
        "category": "Start here",
        "title": "What we learned from a year of building with LLMs",
        "by": "Yan, Bischof, Frye, Husain, Liu, Shankar",
        "type": "Guide",
        "description": "Tactical, operational and strategic lessons from practitioners who shipped LLM products.",
        "link": "https://applied-llms.org/",
        "pick": true
    },
    {
        "category": "Start here",
        "title": "Neural Networks: Zero to Hero",
        "by": "Andrej Karpathy",
        "type": "Course",
        "description": "Build backprop, a tokenizer and GPT from scratch in code. The best way to really get it.",
        "link": "https://karpathy.ai/zero-to-hero.html",
        "pick": true
    },
    {
        "category": "Start here",
        "title": "Designing Data-Intensive Applications",
        "by": "Martin Kleppmann",
        "type": "Book",
        "description": "Storage, replication, partitioning and consistency, explained properly. Worth reading twice.",
        "link": "https://dataintensive.net/",
        "pick": true
    },
    {
        "category": "LLMs and agents",
        "title": "Effective context engineering for AI agents",
        "by": "Anthropic",
        "type": "Guide",
        "description": "Treat context as a finite budget: what to put in, what to retrieve, and when to compact.",
        "link": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "How we built our multi-agent research system",
        "by": "Anthropic",
        "type": "Guide",
        "description": "Orchestrator and subagents in production, with the prompting and eval lessons that came with it.",
        "link": "https://www.anthropic.com/engineering/multi-agent-research-system",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "Agents",
        "by": "Chip Huyen",
        "type": "Blog",
        "description": "A thorough essay on planning, tool use, reflection and why agents fail.",
        "link": "https://huyenchip.com/2025/01/07/agents.html",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "LLM Powered Autonomous Agents",
        "by": "Lilian Weng",
        "type": "Blog",
        "description": "The classic overview of planning, memory and tool use in agent systems.",
        "link": "https://lilianweng.github.io/posts/2023-06-23-agent/",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "Patterns for building LLM-based systems",
        "by": "Eugene Yan",
        "type": "Blog",
        "description": "Evals, RAG, fine-tuning, caching, guardrails and defensive UX, each with examples.",
        "link": "https://eugeneyan.com/writing/llm-patterns/",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "Model Context Protocol",
        "by": "MCP",
        "type": "Docs",
        "description": "The spec and SDKs for connecting models to tools and data.",
        "link": "https://modelcontextprotocol.io/",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "Prompt engineering overview",
        "by": "Anthropic",
        "type": "Docs",
        "description": "Practical prompting techniques, from clear instructions to chaining and long context.",
        "link": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "OpenAI Cookbook",
        "by": "OpenAI",
        "type": "Docs",
        "description": "Runnable examples for function calling, structured outputs, RAG and evals.",
        "link": "https://cookbook.openai.com/",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "DSPy",
        "by": "Stanford NLP",
        "type": "Tool",
        "description": "Program LLM pipelines instead of hand-writing prompts, then optimise them against a metric.",
        "link": "https://dspy.ai/",
        "pick": false
    },
    {
        "category": "LLMs and agents",
        "title": "Prompt Engineering Guide",
        "by": "DAIR.AI",
        "type": "Guide",
        "description": "A broad, well-organised reference of prompting techniques and papers.",
        "link": "https://www.promptingguide.ai/",
        "pick": false
    },
    {
        "category": "RAG and retrieval",
        "title": "Introducing Contextual Retrieval",
        "by": "Anthropic",
        "type": "Guide",
        "description": "Prepend chunk context before embedding and BM25; cuts failed retrievals substantially.",
        "link": "https://www.anthropic.com/news/contextual-retrieval",
        "pick": false
    },
    {
        "category": "RAG and retrieval",
        "title": "RAG from scratch",
        "by": "LangChain",
        "type": "Repo",
        "description": "Notebooks that build query translation, routing, indexing and re-ranking step by step.",
        "link": "https://github.com/langchain-ai/rag-from-scratch",
        "pick": false
    },
    {
        "category": "RAG and retrieval",
        "title": "Pinecone Learn",
        "by": "Pinecone",
        "type": "Guide",
        "description": "Clear explainers on embeddings, vector indexes, hybrid search and chunking.",
        "link": "https://www.pinecone.io/learn/",
        "pick": false
    },
    {
        "category": "RAG and retrieval",
        "title": "MTEB leaderboard",
        "by": "Hugging Face",
        "type": "Tool",
        "description": "Compare embedding models on retrieval and other tasks before you pick one.",
        "link": "https://huggingface.co/spaces/mteb/leaderboard",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "LLM Zoomcamp",
        "by": "DataTalks.Club",
        "type": "Course",
        "description": "Free hands-on course: RAG, vector search, evaluation, monitoring and a final project.",
        "link": "https://github.com/DataTalksClub/llm-zoomcamp",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "LLM evaluation for AI builders",
        "by": "Evidently AI",
        "type": "Course",
        "description": "Free video course with code tutorials on eval datasets, synthetic data and custom evaluators.",
        "link": "https://www.evidentlyai.com/llm-evaluation-course-practice",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "Evaluating the effectiveness of LLM-evaluators",
        "by": "Eugene Yan",
        "type": "Blog",
        "description": "What the research says about LLM-as-a-Judge, and how to use it without fooling yourself.",
        "link": "https://eugeneyan.com/writing/llm-evaluators/",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "Ragas",
        "by": "Ragas",
        "type": "Tool",
        "description": "Metrics and test-set generation for evaluating RAG pipelines.",
        "link": "https://docs.ragas.io/",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "promptfoo",
        "by": "promptfoo",
        "type": "Tool",
        "description": "Test prompts, models and RAG from the CLI or CI, with red-teaming built in.",
        "link": "https://www.promptfoo.dev/",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "Langfuse",
        "by": "Langfuse",
        "type": "Tool",
        "description": "Open-source tracing, evals and prompt management for LLM apps.",
        "link": "https://langfuse.com/",
        "pick": false
    },
    {
        "category": "Evals and LLMOps",
        "title": "LMArena",
        "by": "LMArena",
        "type": "Tool",
        "description": "Crowd-sourced model rankings from blind side-by-side comparisons.",
        "link": "https://lmarena.ai/",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Hugging Face LLM Course",
        "by": "Hugging Face",
        "type": "Course",
        "description": "Transformers, tokenizers, fine-tuning and datasets, free and hands-on.",
        "link": "https://huggingface.co/learn/llm-course",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Hugging Face Agents Course",
        "by": "Hugging Face",
        "type": "Course",
        "description": "Free course from agent basics to frameworks and a certified final project.",
        "link": "https://huggingface.co/learn/agents-course",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Build a Large Language Model (From Scratch)",
        "by": "Sebastian Raschka",
        "type": "Repo",
        "description": "Code for building, pretraining and fine-tuning a GPT-style model in PyTorch.",
        "link": "https://github.com/rasbt/LLMs-from-scratch",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "CS336: Language Modeling from Scratch",
        "by": "Stanford",
        "type": "Course",
        "description": "Build every part of a language model yourself, from tokenizer to training at scale.",
        "link": "https://cs336.stanford.edu/",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "The Illustrated Transformer",
        "by": "Jay Alammar",
        "type": "Blog",
        "description": "The visual explanation of attention that made transformers click for a generation.",
        "link": "https://jalammar.github.io/illustrated-transformer/",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Attention Is All You Need",
        "by": "Vaswani et al.",
        "type": "Paper",
        "description": "The 2017 paper that introduced the transformer.",
        "link": "https://arxiv.org/abs/1706.03762",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Practical Deep Learning for Coders",
        "by": "fast.ai",
        "type": "Course",
        "description": "Top-down, code-first deep learning that gets you training real models fast.",
        "link": "https://course.fast.ai/",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Dive into Deep Learning",
        "by": "d2l.ai",
        "type": "Book",
        "description": "An interactive textbook with runnable code for every concept.",
        "link": "https://d2l.ai/",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "Neural networks",
        "by": "3Blue1Brown",
        "type": "Video",
        "description": "The best visual intuition for gradient descent, backprop and transformers.",
        "link": "https://www.3blue1brown.com/topics/neural-networks",
        "pick": false
    },
    {
        "category": "ML foundations",
        "title": "DeepLearning.AI short courses",
        "by": "DeepLearning.AI",
        "type": "Course",
        "description": "One- to two-hour courses on agents, RAG, evals and fine-tuning with partner teams.",
        "link": "https://www.deeplearning.ai/short-courses/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "The System Design Primer",
        "by": "Donne Martin",
        "type": "Repo",
        "description": "The standard starting point for scalable system design, with worked examples.",
        "link": "https://github.com/donnemartin/system-design-primer",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "ByteByteGo",
        "by": "Alex Xu",
        "type": "Blog",
        "description": "Short, diagram-first explanations of how real systems work.",
        "link": "https://blog.bytebytego.com/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "Site Reliability Engineering",
        "by": "Google",
        "type": "Book",
        "description": "How Google runs production systems: SLOs, on-call, postmortems. Free online.",
        "link": "https://sre.google/books/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "The Twelve-Factor App",
        "by": "Heroku",
        "type": "Guide",
        "description": "The principles behind deployable, scalable services.",
        "link": "https://12factor.net/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "Use The Index, Luke",
        "by": "Markus Winand",
        "type": "Guide",
        "description": "SQL indexing and performance, explained for developers.",
        "link": "https://use-the-index-luke.com/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "Jepsen analyses",
        "by": "Kyle Kingsbury",
        "type": "Blog",
        "description": "What distributed databases actually guarantee under partitions and failures.",
        "link": "https://jepsen.io/analyses",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "The Missing Semester of Your CS Education",
        "by": "MIT",
        "type": "Course",
        "description": "Shell, git, editors, debugging and tooling you are expected to already know.",
        "link": "https://missing.csail.mit.edu/",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "Getting started with CI/CD and GitHub Actions",
        "by": "Shivam Bhadani",
        "type": "Blog",
        "description": "A beginner-friendly guide to setting up CI/CD pipelines with GitHub Actions.",
        "link": "https://medium.com/@shivambhadani_/getting-started-with-ci-cd-an-introductory-guide-to-github-actions-for-new-developers-f216d87f4dab",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "Introduction to RPC in Go",
        "by": "Shivam Bhadani",
        "type": "Blog",
        "description": "Build an RPC client and server in Go, with hands-on examples.",
        "link": "https://medium.com/@shivambhadani_/introduction-to-rpc-in-go-building-rpc-client-and-server-with-golang-5794675e9a12",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "AWS, Part 1: Cloud and EC2",
        "by": "Shivam Bhadani",
        "type": "Blog",
        "description": "Start of a five-part AWS series: EC2, EBS, load balancing, auto scaling and VPC.",
        "link": "https://medium.com/@shivambhadani_/aws-part-1-introduction-to-cloud-and-ec2-f06cdc80a1fc",
        "pick": false
    },
    {
        "category": "Systems and backend",
        "title": "AWS, Part 5: VPC in one article",
        "by": "Shivam Bhadani",
        "type": "Blog",
        "description": "Subnets, routing, gateways and security groups, all in one place.",
        "link": "https://medium.com/@shivambhadani_/aws-part-5-learn-complete-aws-vpc-in-just-one-article-5ffe34888a5c",
        "pick": false
    },
    {
        "category": "Newsletters",
        "title": "Simon Willison's Weblog",
        "by": "Simon Willison",
        "type": "Newsletter",
        "description": "Daily, hands-on notes on new models and tools, with honest testing.",
        "link": "https://simonwillison.net/",
        "pick": false
    },
    {
        "category": "Newsletters",
        "title": "Latent Space",
        "by": "swyx and Alessio",
        "type": "Newsletter",
        "description": "The AI engineer's podcast and newsletter.",
        "link": "https://www.latent.space/",
        "pick": false
    },
    {
        "category": "Newsletters",
        "title": "The Batch",
        "by": "DeepLearning.AI",
        "type": "Newsletter",
        "description": "Weekly AI news with context, from Andrew Ng's team.",
        "link": "https://www.deeplearning.ai/the-batch/",
        "pick": false
    },
    {
        "category": "Newsletters",
        "title": "Interconnects",
        "by": "Nathan Lambert",
        "type": "Newsletter",
        "description": "Deep takes on post-training, RLHF and open models.",
        "link": "https://www.interconnects.ai/",
        "pick": false
    },
    {
        "category": "Newsletters",
        "title": "Import AI",
        "by": "Jack Clark",
        "type": "Newsletter",
        "description": "A long-running weekly read on AI research and policy.",
        "link": "https://importai.substack.com/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "Excalidraw",
        "by": "Excalidraw",
        "type": "Tool",
        "description": "Hand-drawn style diagrams for architecture sketches.",
        "link": "https://excalidraw.com/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "ray.so",
        "by": "Raycast",
        "type": "Tool",
        "description": "Clean code screenshots for posts and slides.",
        "link": "https://ray.so/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "regex101",
        "by": "regex101",
        "type": "Tool",
        "description": "Build and debug regular expressions with explanations.",
        "link": "https://regex101.com/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "crontab.guru",
        "by": "Cron",
        "type": "Tool",
        "description": "Read and write cron schedules without guessing.",
        "link": "https://crontab.guru/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "explainshell",
        "by": "explainshell",
        "type": "Tool",
        "description": "Paste a shell command, see what every flag does.",
        "link": "https://explainshell.com/",
        "pick": false
    },
    {
        "category": "Tools I use",
        "title": "transform.tools",
        "by": "transform.tools",
        "type": "Tool",
        "description": "Convert JSON to TypeScript, Zod, Go structs and more.",
        "link": "https://transform.tools/",
        "pick": false
    },
    {
        "category": "Listening",
        "title": "locked in",
        "by": "Amrit",
        "type": "Playlist",
        "description": "A cinematic deep-work playlist: Hans Zimmer, Ludwig Göransson, Trent Reznor and more.",
        "link": "https://open.spotify.com/playlist/7qAqw0o2NXjiNpa5k4WcqE",
        "pick": false
    }
];

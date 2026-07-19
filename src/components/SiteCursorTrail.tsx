"use client";

import React from "react";
import { CursorWordTrail } from "./CursorWordTrail";

/**
 * Site-wide ambient cursor trail. Spawns Dharmik's craft as monospace tags in
 * the side gutters only (outside the centered content column), so it reads as
 * "this is what I do" without ever sitting behind readable text. Disabled on
 * touch, reduced-motion, and viewports too narrow to have gutters.
 */
const SKILL_WORDS = [
    "AI Engineer",
    "RAG",
    "Multi-Agent",
    "LLMOps",
    "MCP",
    "LangChain",
    "DSPy",
    "HuggingFace",
    "Text2SQL",
    "Vector DBs",
    "PyTorch",
    "Fine-tuning",
    "LLM-as-a-Judge",
    "IngestIQ.ai",
    "MLflow",
    "AWS",
];

export function SiteCursorTrail() {
    return (
        <CursorWordTrail
            overlay
            excludeCenterWidth={1024}
            trailLength={6}
            spawnDistance={100}
            rotationRange={12}
            words={SKILL_WORDS}
        />
    );
}

export default SiteCursorTrail;

import { portfolioData } from "@/data/portfolio";

export const commands = {
    help: [
        "Available commands:",
        "  about          - Learn more about me",
        "  education      - My educational background",
        "  skills         - List my technical expertise",
        "  projects       - View my recent work",
        "  experience     - My professional journey",
        "  certifications - My achievements",
        "  contact        - How to reach me",
        "  clear          - Clear the terminal history",
    ],
    about: [
        `Name: ${portfolioData.name}`,
        `Role: ${portfolioData.role}`,
        "",
        portfolioData.about.summary,
    ],
    education: [
        "EDUCATION",
        "─".repeat(50),
        `Institution: ${portfolioData.education.institution}`,
        `Degree: ${portfolioData.education.degree} in ${portfolioData.education.field}`,
        `Duration: ${portfolioData.education.duration}`,
        `Location: ${portfolioData.education.location}`,
        `GPA: ${portfolioData.education.gpa}`,
        "",
        "Coursework:",
        ...portfolioData.education.coursework.map(c => `  • ${c}`),
    ],
    skills: [
        "TECHNICAL SKILLS",
        "─".repeat(50),
        "",
        "Languages:",
        ...portfolioData.skills.languages.map(s => `  • ${s}`),
        "",
        "Frameworks / Libraries:",
        ...portfolioData.skills.frameworks.map(s => `  • ${s}`),
        "",
        "Tools & Technologies:",
        ...portfolioData.skills.tools.map(s => `  • ${s}`),
        "",
        "Cloud & DevOps:",
        ...portfolioData.skills.cloud.map(s => `  • ${s}`),
        "",
        "Database:",
        ...portfolioData.skills.database.map(s => `  • ${s}`),
        "",
        "Core Concepts:",
        ...portfolioData.skills.coreConcepts.map(s => `  • ${s}`),
        "",
        "Soft Skills:",
        ...portfolioData.skills.softSkills.map(s => `  • ${s}`),
    ],
    projects: [
        "PROJECTS",
        "─".repeat(50),
        ...portfolioData.projects.flatMap(p => [
            "",
            `📦 ${p.name}`,
            `   Duration: ${p.duration}`,
            `   Description: ${p.description}`,
            "",
            `   Details:`,
            ...p.details.map(d => `     • ${d}`),
            "",
            `   Tools: ${p.tools.join(", ")}`,
        ]),
    ],
    experience: [
        "EXPERIENCE",
        "─".repeat(50),
        ...portfolioData.experience.flatMap(e => [
            "",
            `🏢 ${e.company}`,
            `   Role: ${e.role}`,
            `   Duration: ${e.duration}`,
            `   Details: ${e.description}`,
        ]),
    ],
    certifications: [
        "CERTIFICATIONS",
        "─".repeat(50),
        ...portfolioData.certifications.map(c => `  ✓ ${c}`),
    ],
    contact: [
        "GET IN TOUCH",
        "─".repeat(50),
        `  Email:   ${portfolioData.contact.email}`,
        `  GitHub:  ${portfolioData.contact.github}`,
        `  LinkedIn: ${portfolioData.contact.linkedin}`,
        `  Location: ${portfolioData.contact.location}`,
    ],
};

export const handleCommand = (cmd: string): string[] => {
    const cleanCmd = cmd.toLowerCase().trim();
    if (cleanCmd in commands) {
        return commands[cleanCmd as keyof typeof commands];
    }
    if (cleanCmd === "") return [];
    return [`Command not found: ${cleanCmd}. Type 'help' for available commands.`];
};

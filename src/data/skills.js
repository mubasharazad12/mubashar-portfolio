import { SiReact, SiJavascript, SiTypescript, SiTailwindcss, SiSass, SiHtml5, SiCss3, SiNodedotjs, SiDjango, SiAngular, SiFirebase, SiGit, SiGithub, SiWebpack, SiMongodb } from 'react-icons/si';
import { FaCode, FaDatabase, FaCogs } from 'react-icons/fa';

export const skillCategories = [
    {
        title: "Frontend (Core Skills)",
        skills: [
            { name: "React", icon: SiReact },
            { name: "JavaScript", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "SCSS", icon: SiSass },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss3 },
            { name: "Angular", icon: SiAngular }
        ]
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Django", icon: SiDjango },
            { name: "ColdFusion", icon: FaCode },
            { name: "REST APIs", icon: FaCogs },
            { name: "Firebase", icon: SiFirebase },
            { name: "MongoDB", icon: SiMongodb }
        ]
    },
    {
        title: "Tools & Others",
        skills: [
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGithub },
            { name: "Webpack", icon: SiWebpack },
            { name: "XML/JSON", icon: FaDatabase },
            { name: "Agile", icon: FaCogs },

        ]
    }
];

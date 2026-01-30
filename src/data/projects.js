import { SiJavascript, SiReact, SiStripe } from 'react-icons/si';
import { FaNetworkWired } from 'react-icons/fa';

export const projects = [
    {
        title: 'GMC (Ticket Manager)',
        description: 'Redesigned and rebuilt the platform into a fully responsive, mobile-friendly front end. Optimized asset bundling with Webpack, reducing load times.',
        tech: ['JavaScript', 'jQuery', 'Cordova', 'ColdFusion', 'Webpack'],
        link: '#',
        thumbnail: SiJavascript,
        images: [
            'https://placehold.co/600x400/1e293b/38bdf8?text=GMC+Dashboard',
            'https://placehold.co/600x400/1e293b/38bdf8?text=GMC+Mobile+View',
            'https://placehold.co/600x400/1e293b/38bdf8?text=GMC+Settings'
        ]
    },
    {
        title: 'Seating Chart Application (USTA)',
        description: 'Developed an interactive seating chart application enabling real-time seat selection, availability tracking, and customizable layouts for event venues.',
        tech: ['React JS', 'SCSS', 'Local Storage'],
        link: '#',
        thumbnail: SiReact,
        images: [
            'https://placehold.co/600x400/1e293b/38bdf8?text=Seating+Chart+Overview',
            'https://placehold.co/600x400/1e293b/38bdf8?text=Seat+Selection'
        ]
    },
    {
        title: 'GMC & TMan System Integration',
        description: 'Led integration of GMC with TMan systems for real-time data exchange. Designed frontend components and built secure RESTful APIs to improve operational efficiency.',
        tech: ['JavaScript', 'SCSS', 'ColdFusion', 'REST APIs'],
        link: '#',
        thumbnail: FaNetworkWired,
        images: [
            'https://placehold.co/600x400/1e293b/38bdf8?text=System+Integration+Diagram'
        ]
    },
    {
        title: 'Alipay Integration with Stripe',
        description: 'Implemented Alipay payment support within Stripe. Built secure transaction handling with React hooks and middleware, ensuring compliance with synchronous payment flows.',
        tech: ['ReactJS', 'Stripe API', 'React Hooks'],
        link: '#',
        thumbnail: SiStripe,
        images: []
    },
    {
        title: 'Compliance Approvals Portal (DHL)',
        description: 'Built a centralized ReactJS portal with SSO integration for secure compliance approvals. Designed responsive UI components for bulk approval actions.',
        tech: ['ReactJS', 'SSO', 'Responsive UI'],
        link: '#',
        thumbnail: SiReact,
        images: []
    },
];

export const archiveProjects = [
    {
        year: '2021',
        project: 'GMC (Ticket Manager)',
        madeAt: 'Ticket Manager',
        builtWith: ['JavaScript', 'HTML5', 'CSS3', 'Cordova'],
        link: '#',
    },
    {
        year: '2021',
        project: 'Seating Chart Application',
        madeAt: 'USTA',
        builtWith: ['React', 'SCSS', 'Konva.js'],
        link: '#',
    },
    {
        year: '2020',
        project: 'System Integration Component',
        madeAt: 'Shell / Unilever',
        builtWith: ['Node.js', 'ColdFusion', 'REST API'],
        link: '#',
    },
    {
        year: '2020',
        project: 'Alipay Payment Integration',
        madeAt: 'Laver Cup',
        builtWith: ['React', 'Stripe API'],
        link: '#',
    },
    {
        year: '2019',
        project: 'Compliance Portal',
        madeAt: 'DHL',
        builtWith: ['React', 'Redux', 'SSO'],
        link: '#',
    },
    {
        year: '2019',
        project: 'E-commerce Platform',
        madeAt: 'Personal',
        builtWith: ['MERN Stack', 'Redux'],
        link: '#',
    }
];

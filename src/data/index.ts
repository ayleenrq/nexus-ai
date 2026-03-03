import type { Award, Project, Service, Testimonial } from '../types';

export const SERVICES: Service[] = [
    { num: '01', title: 'Autonomous Robotics', desc: 'Hardware & Software Integration' },
    { num: '02', title: 'Cognitive AI Models', desc: 'Machine Learning & NLP' },
    { num: '03', title: 'Predictive Analytics', desc: 'Data Processing & Insights' },
];

export const PROJECTS: Project[] = [
    {
        id: 1,
        title: 'Project Sentinel',
        desc: 'Autonomous Security',
        img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 2,
        title: 'Atlas Unit',
        desc: 'Industrial Robotics',
        img: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 3,
        title: 'Neural Net v4',
        desc: 'Cognitive Core',
        img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 4,
        title: 'Nexus UI',
        desc: 'Interface Design',
        img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    },
];

export const AWARDS: Award[] = [
    { num: '01', title: 'Global AI Excellence', project: 'Sentinel Core', category: 'Innovation', year: '2025' },
    { num: '02', title: 'Robotics Award - Gold', project: 'Atlas Unit', category: 'Hardware', year: '2024' },
    { num: '03', title: 'Tech Innovation', project: 'Neural Net v4', category: 'Software', year: '2024' },
    { num: '04', title: 'Future Design', project: 'Nexus UI', category: 'Interface', year: '2023' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        num: '01',
        name: 'Dr. Elena Rostova',
        active: true,
        text: 'The autonomous systems completely transformed how our facility operates. The new neural integration feels seamless, consistent, and perfectly reflects our operational goals.',
    },
    { num: '02', name: 'Marcus Chen', active: false },
    { num: '03', name: 'Sarah Jenkins', active: false },
];

export const HERO_CAPABILITIES = [
    { num: '(01)', label: 'Neural Networks' },
    { num: '(02)', label: 'Autonomous Robotics' },
    { num: '(03)', label: 'Cognitive Computing' },
];

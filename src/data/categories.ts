
export const categories = [
    {
        id: 'architecture',
        title: 'Software Architecture',
        description: 'Architectural patterns, DDD, C4, ADR and system design.',
        icon: 'network',
        color: '#60a5fa',
        href: '/architecture/',
    },
    {
        id: 'development',
        title: 'Software Development',
        description: '.NET, Java, Spring Boot and frontend development.',
        icon: 'code',
        color: '#a78bfa',
        href: '/development/',
    },
    {
        id: 'cloud',
        title: 'Cloud Engineering',
        description: 'AWS, Azure, serverless and cloud-native solutions.',
        icon: 'cloud',
        color: '#fbbf24',
        href: '/cloud/',
    },
    {
        id: 'labs',
        title: 'Engineering Labs',
        description: 'Practical implementations and technical experiments.',
        icon: 'flask',
        color: '#34d399',
        href: '/labs/',
    },
    {
        id: 'journal',
        title: 'Learning Journal',
        description: 'Technical articles, certifications and learning notes.',
        icon: 'book',
        color: '#f472b6',
        href: '/journal/',
    },
    {
        id: 'tools',
        title: 'Developer Tools',
        description: 'Interactive calculators and engineering utilities.',
        icon: 'wrench',
        color: '#22d3ee',
        href: '/tools/',
    },
] as const;

export const personalCategories = [
    {
        id: 'finance',
        title: 'Personal Finance',
        description: 'Investing, financial independence and money management.',
        icon: 'finance',
        color: '#34d399',
        href: '/finance/',
    },
    {
        id: 'gaming',
        title: 'Gaming',
        description: 'Game guides, utilities and personal experiences.',
        icon: 'gaming',
        color: '#a78bfa',
        href: '/gaming/',
    },
    {
        id: 'music',
        title: 'Music & Fingerstyle',
        description: 'Guitar arrangements and musical projects.',
        icon: 'music',
        color: '#fb923c',
        href: '/music/',
    },
] as const;

export const allCategories = [
    ...categories,
    ...personalCategories,
] as const;

export type Category = typeof allCategories[number];
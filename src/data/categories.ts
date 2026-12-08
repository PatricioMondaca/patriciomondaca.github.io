
export const categories = [
    {
        id: 'architecture',
        title: 'Software Architecture',
        description: 'Architectural patterns, DDD, C4, ADR and system design.',
        icon: 'network',
        href: '/architecture/',
    },
    {
        id: 'development',
        title: 'Software Development',
        description: '.NET, Java, Spring Boot and frontend development.',
        icon: 'code',
        href: '/development/',
    },
    {
        id: 'cloud',
        title: 'Cloud Engineering',
        description: 'AWS, Azure, serverless and cloud-native solutions.',
        icon: 'cloud',
        href: '/cloud/',
    },
    {
        id: 'labs',
        title: 'Engineering Labs',
        description: 'Practical implementations and technical experiments.',
        icon: 'flask',
        href: '/labs/',
    },
    {
        id: 'journal',
        title: 'Learning Journal',
        description: 'Technical articles, certifications and learning notes.',
        icon: 'book',
        href: '/journal/',
    },
    {
        id: 'tools',
        title: 'Developer Tools',
        description: 'Interactive calculators and engineering utilities.',
        icon: 'wrench',
        href: '/tools/',
    },
] as const;

export const personalCategories = [
    {
        id: 'finance',
        title: 'Personal Finance',
        description: 'Investing, financial independence and money management.',
        icon: 'finance',
        href: '/finance/',
    },
    {
        id: 'gaming',
        title: 'Gaming',
        description: 'Game guides, utilities and personal experiences.',
        icon: 'gaming',
        href: '/gaming/',
    },
    {
        id: 'music',
        title: 'Music & Fingerstyle',
        description: 'Guitar arrangements and musical projects.',
        icon: 'music',
        href: '/music/',
    },
] as const;

export const allCategories = [
    ...categories,
    ...personalCategories,
] as const;

export type Category = typeof allCategories[number];
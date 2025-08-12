import { FeatureItem, LeaderBoardItem, QACardItem, Tag } from "@/types/landing-page";
import { QAForumCardItem } from "@/types/q_a-page";
import { Award, BookOpen, MessageCircle, Users } from 'lucide-react';

export const features: FeatureItem[] = [
    {
        icon: MessageCircle,
        title: "Q&A Forum",
        description: "Get your questions answered by experienced alumni from your field."
    },
    {
        icon: BookOpen,
        title: "Knowledge Sharing",
        description: "Access blogs, articles, and resources shared by successful alumni."
    },
    {
        icon: Users,
        title: "Mentorship Meets",
        description: "Schedule one-on-one virtual meetings with alumni mentors."
    },
    {
        icon: Award,
        title: "Recognition System",
        description: "Earn badges and certificates for your contributions to the community."
    }
]

export const questions: QACardItem[] = [
    {
        avatar: "globe.svg",
        name: "John Doe",
        post: "Software Engineer",
        question: "What are the best resources for learning web development?",
        likes: 10,
        answers: 5,
        tags: ["Career", "Technology", "Portfolio"]
    },
    {
        avatar: "globe.svg",
        name: "Sarah Chen",
        question: "How do I improve my resume for a job interview?",
        likes: 10,
        answers: 5,
        post: "Talent Aqasition",
        tags: ["Career", "Technology", "Portfolio"]
    },
    {
        avatar: "globe.svg",
        name: "Mike Rodriguez",
        question: "Best practices for technical interviews at FAANG companies?",
        likes: 10,
        answers: 5,
        post: "UX Designer",
        tags: ["Career", "Technology", "Portfolio"]
    }
]

export const LeaderBoard: LeaderBoardItem[] = [
    {
        avatar: "globe.svg",
        name: "Dr. Alex Thompson",
        company: "Google",
        passout: 2015,
        badges: ["Top Mentor", "Knowledge Sharer", "Community Builder"],
        points: 2540,
    },
    {
        avatar: "globe.svg",
        name: "Dr. Alex Thompson",
        company: "Google",
        passout: 2015,
        badges: ["Top Mentor", "Knowledge Sharer", "Community Builder"],
        points: 2450,
    },
    {
        avatar: "globe.svg",
        name: "Dr. Alex Thompson",
        company: "Google",
        passout: 2015,
        badges: ["Top Mentor", "Knowledge Sharer", "Community Builder"],
        points: 2340,
    }
]

export const popularTags: Tag[] = [
    {
        title: "Career"
    },
    {
        title: "Technical Interview"
    },
    {
        title: "Software Engineering"
    },
    {
        title: "Data Science"
    },
    {
        title: "Product Management"
    },
    {
        title: "Startup"
    },
    {
        title: "FAANG"
    },
    {
        title: "Remote Work"
    },
    {
        title: "Leadership"
    }
]

export const qaForumCards: QAForumCardItem[] = [
    {
        id: 1,
        avatar: "",
        name: "Sarah Johnson",
        time: new Date(),
        question: "What are the best practices for transforming from academia to industry in software engineering?",
        isAnswered: true,
        tags: ["Career", "Software Engineering", "Industry Transition"],
        comments: 8,
        views: 234,
        likes: 45,
        questionLink: ""
    },
    {
        id: 2,
        avatar: "",
        name: "Michael Lee",
        time: new Date(),
        question: "How do I prepare for technical interviews at FAANG companies?",
        isAnswered: false,
        tags: ["Technical Interview", "FAANG", "Career"],
        comments: 12,
        views: 410,
        likes: 67,
        questionLink: ""
    },
    {
        id: 3,
        avatar: "",
        name: "Priya Patel",
        time: new Date(),
        question: "What skills are essential for a successful remote software engineering career?",
        isAnswered: true,
        tags: ["Remote Work", "Software Engineering", "Career"],
        comments: 5,
        views: 180,
        likes: 32,
        questionLink: ""
    },
    {
        id: 4,
        avatar: "",
        name: "David Kim",
        time: new Date(),
        question: "How can I transition from a developer to a product manager?",
        isAnswered: false,
        tags: ["Product Management", "Career", "Leadership"],
        comments: 9,
        views: 295,
        likes: 54,
        questionLink: ""
    },
    {
        id: 5,
        avatar: "",
        name: "Emily Chen",
        time: new Date(),
        question: "What are the most important data science tools to learn in 2024?",
        isAnswered: true,
        tags: ["Data Science", "Career"],
        comments: 7,
        views: 210,
        likes: 39,
        questionLink: ""
    },
    {
        id: 6,
        avatar: "",
        name: "Carlos Ramirez",
        time: new Date(),
        question: "How do startups differ from big tech companies in terms of engineering culture?",
        isAnswered: false,
        tags: ["Startup", "FAANG", "Software Engineering"],
        comments: 6,
        views: 175,
        likes: 28,
        questionLink: ""
    },
    {
        id: 7,
        avatar: "",
        name: "Anna Müller",
        time: new Date(),
        question: "What leadership qualities are most valued in tech teams?",
        isAnswered: true,
        tags: ["Leadership", "Software Engineering"],
        comments: 10,
        views: 320,
        likes: 61,
        questionLink: ""
    },
    {
        id: 8,
        avatar: "",
        name: "Omar Farouk",
        time: new Date(),
        question: "How can I build a strong professional network in the tech industry?",
        isAnswered: false,
        tags: ["Career", "Community", "Leadership"],
        comments: 4,
        views: 98,
        likes: 17,
        questionLink: ""
    },
    {
        id: 9,
        avatar: "",
        name: "Julia Rossi",
        time: new Date(),
        question: "What are the key differences between data science and software engineering roles?",
        isAnswered: true,
        tags: ["Data Science", "Software Engineering"],
        comments: 11,
        views: 260,
        likes: 48,
        questionLink: ""
    },
    {
        id: 10,
        avatar: "",
        name: "Tomás Silva",
        time: new Date(),
        question: "How do I negotiate a remote work contract with a new employer?",
        isAnswered: false,
        tags: ["Remote Work", "Career"],
        comments: 3,
        views: 85,
        likes: 12,
        questionLink: ""
    },
    
]
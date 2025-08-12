import { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type QAForumCardItem = {
    id: number;
    avatar: string;
    name: string;
    time: Date;
    isAnswered: boolean;
    question: string;
    tags: string[];
    comments: number;
    views: number;
    likes: number;
    questionLink: string;
}
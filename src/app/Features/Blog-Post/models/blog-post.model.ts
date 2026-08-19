import { Category } from "../../Category/Models/Category";

export interface BlogPosts {
    id: string
    title: string;
    shortDescription: string;
    content: string;
    featuredImageUrl: string;
    urlHandle: string;
    author: string;
    publishedDate: Date;
    isVisible: boolean;
    categories:Category[];
}
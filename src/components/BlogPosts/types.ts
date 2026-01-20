import type {BlogPostType} from "../BlogPost/types.ts";

export type BlogPostsType = BlogPostType[];

export type BlogPostsProps = {
    blogPosts: BlogPostsType
}
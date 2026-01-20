import React from 'react';
import BlogPost from "../BlogPost";
import type {BlogPostsProps} from "./types.ts";

const BlogPosts: React.FC<BlogPostsProps> = ({blogPosts}) => (
    blogPosts.map((blogPost) => <BlogPost key={blogPost.title} {...blogPost}/>)
);

export default BlogPosts;


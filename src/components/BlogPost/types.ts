export type BlogPostType = {
    title: string,
    subTitle: string,
    authorName: string,
    content: string,
    picture: string,
    date: string,
    tags: string[],
    likes: number,
}

export type BlogPostProps = BlogPostType;
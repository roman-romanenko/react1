import React, {useState} from 'react';
import type {BlogPostProps} from "./types.ts";
import Tags from "../Tags";

const BlogPost: React.FC<BlogPostProps> = ({
    authorName,
    title,
    content,
    subTitle,
    picture,
    date,
    tags,
    likes
}) => {
    const [likesCount, setLikesCount] = useState(likes);
    const [liked, setLiked] = useState(false);

    const likesHandler = () => {
        if (liked) {
            setLikesCount(prev => prev - 1);
        } else {
            setLikesCount(prev => prev + 1);
        }
        setLiked(!liked);
    }
    return (
        <article className="blog-post">
            <div className="blog-post__image">
                <img src={picture} alt={title} />
            </div>
            <header className="blog-post__header">
                <h4 className="blog-post__title">{title}</h4>
                 <p className="blog-post__subtitle">{subTitle}</p>
                <span className="blog-post__author">By {authorName}</span>
                <span className="blog-post__date">{date}</span>
            </header>
            <Tags tags={tags || []}/>
            <section className="blog-post__content">
                {content}
            </section>
            <footer>
                <div className="blog-post__likes">{likesCount}
                    <button className={"blog-post__likes-button"}  onClick={likesHandler}>
                        <i className={`fa ${liked ? 'fa-heart' : 'fa-heart-o'}`}></i>
                    </button>
                </div>
            </footer>
        </article>
    );
};

export default BlogPost;

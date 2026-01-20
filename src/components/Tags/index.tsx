import React from 'react';
import type {TagsProps} from "./types.ts";

const Tags: React.FC<TagsProps> = ({ tags }) => {
    return tags.map((tag, index) => (
        <a key={index} className={"tag"} href={`/#${tag}`}>#{tag}</a>
    ))
};

export default Tags;
import React from 'react';
import type {TitleProps} from "./types.ts";

const Title: React.FC<TitleProps> = ({title, subTitle}) => {
    return (
        <div className={"title__container"}>
            <h1 className={"title"} >{title}</h1>
            <h3 className={"sub-title"}>{subTitle}</h3>
        </div>
    );
};

export default Title;

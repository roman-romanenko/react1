import React from 'react';

const Footer: React.FC = () => {
    return (
        <div className={"footer__container"}>
            ©Romanenko, {new Date().getFullYear()}
        </div>
    );
};

export default Footer;
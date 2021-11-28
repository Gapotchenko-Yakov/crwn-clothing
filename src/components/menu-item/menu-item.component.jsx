import React from "react";

import './menu-item.styles.scss';

export const MenuItem = ({title, subtitle, imageUrl, size}) => (
    <div 
    style={{
        backgroundImage: `url(${imageUrl})`
    }}
    className={`menu-item ${size}`}>
                  <div className="content">
                      <h1 className="title">{title}</h1>
                      <span className="subtitle">{subtitle}</span>
                  </div>
    </div>
);




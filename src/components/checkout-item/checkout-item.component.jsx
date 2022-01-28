import React from "react";

import './checkout-item.styles.scss'

const CheckoutItem = ({cartItem: {name, quantity, price}}) => (
    <div className="checkout-item">
        <div className="image-container">
            <img src="" alt="checkout item" />
        </div>
        <span className="name"></span>
        <span className="quantity"></span>
        <span className="price"></span>
        <div className="remove-button"> &#10005; </div>
    </div>
)

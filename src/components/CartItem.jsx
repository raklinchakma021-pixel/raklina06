import React from 'react';

const CartItem = ({item, remove}) => {
    return (
        <div>
            <div>
                <h3>{item.icon}{item.name}</h3>
                <button onClick={() => remove(item.id)}>Remove</button>
            </div>
        </div>
    );
};

export default CartItem;
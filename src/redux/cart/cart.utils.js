export const addItemToCart = (cartItems, cartItemAdd) => {
    const existingCartItem = cartItems.find(item => item.id === cartItemAdd.id)

    if(existingCartItem) {
        return cartItems.map(item =>
            item.id === cartItemAdd.id
            ? {...item, quantity: item.quantity + 1}
            : item
            )
    
    } else {
        return [...cartItems, {...cartItemAdd, quantity: 1}]
    }

}
import { useState } from 'react';
import { INITIAL_PRODUCTS } from './data/products';
import { ProductList } from './components/ProductList';
import { OrderSummary } from './components/OrderSummary';
import styles from './components/App.module.css';

function App() {
    const shopName = "Jersey Shop Made with React JS";
    const [items, setItems] = useState(INITIAL_PRODUCTS);

    const bagItems = items.filter(item => item.isInBag);
    const totalItems = bagItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = bagItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const addToBag = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, isInBag: true } : item
        ));
    };

    const changeQuantity = (id, delta) => {
        setItems(items.map(item => {
            if (item.id !== id) return item;
            const nextQuantity = Math.max(1, item.quantity + delta);
            return { ...item, quantity: nextQuantity, isInBag: true };
        }));
    };

    const removeFromBag = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, isInBag: false, quantity: 1 } : item
        ));
    };

    return (
        <main className={styles.main}>
            <ProductList
                shopName={shopName}
                items={items}
                onAddToBag={addToBag}
                onChangeQuantity={changeQuantity}
                onRemoveFromBag={removeFromBag}
            />
            <OrderSummary
                bagItems={bagItems}
                totalPrice={totalPrice}
                totalItems={totalItems}
            />
        </main>
    );
}

export default App;

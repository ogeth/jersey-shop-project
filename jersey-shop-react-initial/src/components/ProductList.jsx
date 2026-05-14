import { Header } from './Header';
import { ProductCard } from './ProductCard';
import styles from './ProductList.module.css';

export function ProductList({ shopName, items, onAddToBag, onChangeQuantity, onRemoveFromBag }) {
    return (
        <section className={styles.items}>
            <Header shopName={shopName} />
            {items.map(item => (
                <ProductCard
                    key={item.id}
                    item={item}
                    onAddToBag={onAddToBag}
                    onChangeQuantity={onChangeQuantity}
                    onRemoveFromBag={onRemoveFromBag}
                />
            ))}
        </section>
    );
}

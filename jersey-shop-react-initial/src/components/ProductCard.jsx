import styles from './ProductCard.module.css';

export function ProductCard({ item, onAddToBag, onChangeQuantity, onRemoveFromBag }) {
    return (
        <div className={`${styles.product} ${item.isInBag ? styles.active : ''}`}>
            <div className={styles.photo} onClick={() => onAddToBag(item.id)}>
                <img src={`./img/${item.photo}`} alt={item.name} />
            </div>
            <div className={styles.description}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.price}>$ {item.price.toFixed(2)}</span>
                <button
                    className={styles.addButton}
                    onClick={() => onAddToBag(item.id)}
                    type="button"
                >
                    {item.isInBag ? 'Added' : 'Add to Basket'}
                </button>
                {item.isInBag && (
                    <div className={styles.quantityArea}>
                        <button
                            type="button"
                            disabled={item.quantity <= 1}
                            onClick={() => onChangeQuantity(item.id, -1)}
                        >
                            -
                        </button>
                        <span className={styles.quantity}>{item.quantity}</span>
                        <button
                            type="button"
                            onClick={() => onChangeQuantity(item.id, 1)}
                        >
                            +
                        </button>
                        <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => onRemoveFromBag(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

import styles from './OrderSummary.module.css';

export function OrderSummary({ bagItems, totalPrice, totalItems }) {
    return (
        <section className={styles.summary}>
            <strong>Order Summary</strong>
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {bagItems.length === 0 ? (
                        <tr>
                            <td colSpan="2">Your basket is empty. Click a jersey to add it.</td>
                        </tr>
                    ) : (
                        bagItems.map(item => (
                            <tr key={item.id}>
                                <td>{item.quantity}x {item.name}</td>
                                <td>$ {(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        ))
                    )}
                    <tr>
                        <th>Total</th>
                        <th>$ {totalPrice.toFixed(2)}</th>
                    </tr>
                </tbody>
            </table>
            {bagItems.length > 0 && (
                <div className={styles.summaryFooter}>
                    {totalItems} item{totalItems === 1 ? '' : 's'} in basket
                </div>
            )}
        </section>
    );
}

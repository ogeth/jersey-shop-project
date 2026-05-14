import styles from './Header.module.css';

export function Header({ shopName }) {
    return <h4 className={styles.header}>{shopName}</h4>;
}

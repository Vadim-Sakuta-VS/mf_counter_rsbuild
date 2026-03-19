import { useNavigate } from "react-router";
import styles from './Header.module.css';

export const Header = () => {
    const navigate = useNavigate();

    return <div className={styles.header}>
        <button onClick={() => navigate(-1)}>Назад</button>
        <h2>Удивительный счетчик</h2>
        <button onClick={() => navigate("test")}>Проверка 404</button>
    </div>
}
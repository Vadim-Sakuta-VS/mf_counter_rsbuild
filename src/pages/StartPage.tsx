import { useNavigate } from "react-router";

export const StartPage = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h4>Попробуй кликни</h4>
            <div>
                <button onClick={() => navigate('process')}>Открыть</button>
            </div>
        </div>
    );
}
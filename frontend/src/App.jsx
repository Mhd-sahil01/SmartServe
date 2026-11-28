import { useEffect } from "react";
import api from "./services/api";

function App() {
    useEffect(() => {
        api.get("health/")
            .then((response) => {
                console.log("Backend Response:", response.data);
            })
            .catch((error) => {
                console.error("API Error:", error);
            });
    }, []);

    return (
        <div>
            <h1>SmartServe</h1>
            <p>Frontend connected to backend testing.</p>
        </div>
    );
}

export default App;
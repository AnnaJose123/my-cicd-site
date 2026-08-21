import React, { useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

function App() {
    const [status, setStatus] = useState("");

    function confirmDeployment() {
        setStatus("React is running on GitHub Pages.");
    }

    return React.createElement(
        "main",
        null,
        React.createElement(
            "section",
            { className: "panel" },
            React.createElement("div", { className: "eyebrow" }, "Pipeline / production"),
            React.createElement("h1", null, "Successfully deployed."),
            React.createElement(
                "p",
                null,
                "This page is rendered by React and published automatically through GitHub Actions."
            ),
            React.createElement("button", { onClick: confirmDeployment }, "Check React"),
            React.createElement("p", { className: "status", role: "status" }, status)
        )
    );
}

createRoot(document.getElementById("root")).render(React.createElement(App));
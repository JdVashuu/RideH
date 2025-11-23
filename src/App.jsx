import "./App.css";
import { useEffect, useState } from "react";
import MapView from "./components/MapView";

function App() {
    return (
        <>
            <div className="h-screen w-screen flex items-center justify-center bg-gray-200">
                <div className="h-[80%] w-[80%] border-4 border-black">
                    <MapView />
                </div>
            </div>
        </>
    );
}

export default App;

import { Route, Routes, Navigate } from "react-router-dom";
import Games from "../activity/games/Games";
import Error404 from "../error/Error404";

export default function ActivityRouter () {
     return(
        <>
            <Routes>
                <Route path="/" element={ <Navigate to="/games" /> } />
                <Route path="/games" element={ <Games/> } />

                <Route path="*" element={<Error404/>} />
            </Routes>
        </>
     );
}
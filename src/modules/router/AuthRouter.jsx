import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../auth/Home";
import Error403 from "../error/Error403";
import Error404 from "../error/Error404";

export default function AuthRouter () {

    return (
        <>
            <Routes>
                <Route path="/" element={ <Navigate to="/auth/home" /> } />
                <Route path="/auth/home" element={ <Home /> } />

                <Route path="/auth/*" element={<Error403/>} />
                <Route path="*" element={ <Error404 />} /> 
                <Route path="/public/*" element={ <Navigate to="/" /> } />
            </Routes>
        </>
    );
}
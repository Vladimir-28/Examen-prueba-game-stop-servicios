import { Navigate, Route, Routes } from "react-router-dom";
import Error404 from "../error/Error404";
import Login from "../public/Login";
import Erro401 from "../error/Error401";

export default function PublicRouter () {

    return (
        <>
            <Routes>
                <Route path="/" element={ <Navigate to="/login" /> } />
                <Route path="/login" element={ <Login /> } />

                <Route path="/auth/*" element={<Erro401 />} />
                <Route path="*" element={ <Error404 />} /> 
            </Routes>
        </>
    );
}
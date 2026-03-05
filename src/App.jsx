import { useState } from "react";
import AuthRouter from "./modules/router/AuthRouter";
import PublicRouter from "./modules/router/PublicRouter";
import ActivityRouter from "./modules/router/ActivityRouter";

export default function App() {
  const [activity, setActivity] = useState(true);
  const [session, setSession] = useState(true);

  const handleRouter = session => session ? (<AuthRouter/>) : (<PublicRouter/>) ;

  return (
    <main className="p-5 text-white" style={{backgroundColor: '#17191c'}}>
      <p><span className="fs-1"><i className="bi bi-joystick"></i> Game Stop</span> <span className="opacity-50 ms-2"><small>por Vladimir Julio Ramirez 5B</small></span></p>
      <hr />
      {!!activity ? (<ActivityRouter/>) : (handleRouter(session))}
    </main>
  );
}
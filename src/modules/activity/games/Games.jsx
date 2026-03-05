import { useEffect, useState } from "react";
import GameCard from "./components/GameCard";
import GamesController from "./controller/games.controller";

export default function Games() {
    const [gameList, setGameList] = useState([]);

    const handleGames = async () => setGameList(await GamesController.findAll());

    useEffect(() => {
        handleGames();
    }, []);

    return (
        <div className="w-100" style={{ height: '90%', overflowY: 'auto', overflowX: 'hidden' }}>
            <div className="row g-3">
               {gameList.length === 0 ? (
                <></>
               ) : (
                gameList.map(game => (<GameCard game={game}/>))
               ) }
            </div>
        </div>
    );
}
export default function GameCard({ game }) {
    const handlePlatform = platform => {
        switch (platform) {
            case "PC":
                return <img className="me-2" src="/pc.png" height={35} width={35} alt="" />
            case "XB":
                return <img className="me-2" src="/xbox.png" height={35} width={35} alt="" />
            case "PS":
                return <img className="me-2" src="/ps.png" height={35} width={35} alt="" />
            case "NS":
                return <img className="me-2" src="/ns.png" height={35} width={35} alt="" />
        }
    }

    const getRating = value => {
        let rating = [];
        let half = value % parseInt(value) > 0;
        let left = 5 - parseInt(value) - (half ? 1 : 0);
        for (let i = 0; i < parseInt(value); i++) {
            rating.push(<i className="bi bi-star-fill me-1"></i>);
        }
        if (half) {
            rating.push(<i className="bi bi-star-half me-1"></i>);
        }
        for (let i = 0; i < left; i++) {
            rating.push(<i className="bi bi-star me-1"></i>);
        }
        return <>{rating}</>;
    }


    return (
        <div className="col-3">
            <div className="card rounded-4 bg-dark text-white h-100">
                <div className="card-body d-flex flex-column">
                    <div className="mb-3 w-100 bg-secondary rounded-2" style={{ height: 180 }}>
                        <img className="card-img" style={{ height: '100%', width: '100%', objectFit: 'cover' }} src={game ? (game.imgUrl) : ("")} alt="" />
                    </div>

                    <div>
                        <p>{game ? (
                            game.categories.map(category => (<span className="badge me-2" style={{ backgroundColor: '#17191c' }}>{category}</span>
                            ))
                        ) : (
                            <></>
                        )}</p>
                    </div>
                    <p className="mb-0 fs-5 fw-bold">{game ? (game.name) : ("Game name")}</p>
                    <p className="mb-0 fs-2 fw-lighter">${game ? (game.price) : ("0.00")}</p>
                    <p className="text-warning">
                        {getRating(game.rating)}
                        <small className="ms-2 text-decoration-underline text-primary"><span>{game ? (game.reviews) : ("0")} reseñas</span></small>
                    </p>
                    <div className="mb-3">
                        <p className="mb-1">Plataformas:</p>
                        {game ? (
                            game.platforms.map(platform => handlePlatform(platform))
                        ) : (
                            <></>
                        )}
                    </div>
                    <div className="mt-auto">
                        <button className="col-12 btn btn-primary mb-2"><i className="bi bi-bag"></i> Comprar ahora</button>
                        <button className="col-12 btn btn-outline-primary"><i className="bi bi-cart-plus"></i> Agregar al carrito</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
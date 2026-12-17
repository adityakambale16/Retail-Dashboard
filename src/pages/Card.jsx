import CardKpi from "../components/CardKpi"
import card from "../data/card"

const Card = () => {
    return(
        <div className="row g-3">
            {card.map(c => (
                <div className="col-12 col-md-4" key={c.id}>
                    <CardKpi
                        id={c.id}
                        name={c.name}
                        price={c.price}
                        points={c.points}
                        s={c.s}
                    />
                </div>
            ))}
        </div>
    )
}

export default Card
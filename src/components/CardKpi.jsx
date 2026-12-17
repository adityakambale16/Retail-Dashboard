const CardKpi = ({id, name, price, points, s}) => {
    return(
        <div className="dashboard-card">
            <h5>{name}</h5>
            <h2>{price}</h2>
            {points && <p className="change-down">{points}</p>}
            {s && <p>{s}</p>}
        </div>
    )
}

export default CardKpi
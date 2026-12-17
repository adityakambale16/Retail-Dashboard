const Filter = () => {
    return(
        <div className="filter-panel">
            <div className="row g-3">
                <div className="col-12 col-md-4">
                    <label>Product Group</label>
                    <select className="form-select">
                        <option>All</option>
                        <option>Paithani</option>
                        <option>Banarasi Milk</option>
                        <option>Kanjeevaram</option>
                        <option>Handloom cotton</option>
                        <option>Everyday Sarees</option>
                        <option>Lehenga</option>
                        <option>Kurtas</option>
                    </select>
                </div>

                <div className="col-12 col-md-4">
                    <label>Store</label>
                    <select className="form-select">
                        <option>All</option>
                        <option>Store A</option>
                        <option>Store B</option>
                        <option>Store C</option>
                    </select>
                </div>

                <div className="col-12 col-md-4">
                    <label>Confidence</label>
                    <select className="form-select">
                        <option>All</option>
                        <option>Move Now</option>
                        <option>Small Trial</option>
                        <option>Watch</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Filter
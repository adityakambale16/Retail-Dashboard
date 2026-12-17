import React from 'react'

const Chart = () => {
    const stores = [
        { name: 'Store A', stock: 38, sales: 38 },
        { name: 'Store B', stock: 36, sales: 35 },
        { name: 'Store C', stock: 26, sales: 28 },
    ]

    return (
        <section className="dashboard-section share-chart">
            <h4 className="section-title">Share of stock and share of sales</h4>
            <div className="share-chart-header" aria-hidden="true">
                <span>Store</span>
                <span><i className="share-legend-stock" />Stock</span>
                <span><i className="share-legend-sales" />Sales</span>
            </div>
            <div>
                {stores.map(({ name, stock, sales }) => (
                    <div className="share-progress-row" key={name}>
                        <span className="share-store-name">{name}</span>
                        {[['stock', stock], ['sales', sales]].map(([type, value]) => (
                            <div className="share-metric" key={type}>
                                <div
                                    className={`progress share-progress share-progress-${type}`}
                                    role="progressbar"
                                    aria-label={`${type === 'stock' ? 'Stock' : 'Sales'} share for ${name}`}
                                    aria-valuenow={value}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                >
                                    <div className="progress-bar" style={{ width: `${value}%` }} />
                                </div>
                                <span className="share-value">{value}%</span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Chart
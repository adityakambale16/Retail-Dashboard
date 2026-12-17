import React from 'react'

const Panel = () => {
    return (
        <section className="price-cut-card" aria-labelledby="price-cut-title">
            <h3 id="price-cut-title">Price-cut suggestions</h3>

            <div className="price-suggestions-preview" aria-hidden="true">
                <span className="price-skeleton-line price-skeleton-long" />
                <span className="price-skeleton-line price-skeleton-short" />
                <span className="price-skeleton-line price-skeleton-medium" />
            </div>

            <div className="price-unlock">
                <a href="#price-modal" className="price-unlock-button">
                    Unlock for ₹799
                </a>
            </div>

            <div id="price-modal" className="price-modal-backdrop">
                <a href="#" className="price-modal-backdrop-close" aria-label="Close dialog" />
                <div
                    className="price-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="price-modal-title"
                >
                    <div className="price-modal-header">
                        <h4 id="price-modal-title">Unlock price-cut suggestions?</h4>
                        <a href="#" className="price-modal-close" aria-label="Close dialog">×</a>
                    </div>
                    <p>The price is ₹799. This is a test, so no payment is taken.</p>
                    <div className="price-modal-actions">
                        <a href="#" className="price-modal-cancel">Cancel</a>
                        <a href="#" className="price-modal-confirm">Confirm</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Panel
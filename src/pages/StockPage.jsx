import Chart from "../components/Chart"
import Filter from "../components/Filter"
import Panel from "../components/Panel"
import Card from "./Card"

const StockPage = () => {
    return(
        <div className="container-fluid px-lg-4">
            <header className="dashboard-header">
                <h2>Stock, Price and supplier decisions</h2>
                <p>This pages uses sample data</p>
            </header>
            <Filter />
            <Card/>
            <Chart/>
            <Panel/>
        </div>
    )
}

export default StockPage
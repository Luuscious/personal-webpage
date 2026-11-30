import { useState } from 'react'
// import './App.css'
import {
    analyzeStock,
    VerticalAlignContainer,
    VerticalAlignContent,
    DashboardGridContainer
} from "./stockAnalysisDashboard"
import { DNA } from 'react-loader-spinner'
import './stockAnalysisDashboard.css'
import DashboardGrid from './dashboardgrid'
import './dashboard.css'

function stockAnalysisDashboard() {
    const [stockData, setStockData] = useState<any>(undefined)
    const [stockSymbol, setStockSymbol] = useState('');
    const [isLoading, setIsLoading] = useState(false)
    const [gotData, setGotData] = useState(false)

    function goBack() {
        setGotData(false)
        setIsLoading(false)
    }

    async function runStockAnalysis() {
        setIsLoading(true)
        const gotStockData = await analyzeStock(stockSymbol)
        if (gotStockData) {
            setStockData(gotStockData)
            setGotData(true)
            setIsLoading(false)
        } else {
            goBack()
        }
    }

    if (gotData) {
        return (
            <VerticalAlignContainer className="dashboard-page">
                <VerticalAlignContent>
                    <DashboardGridContainer className="dashboard-shell">
                        <div>
                            <div onClick={goBack}>Back</div>
                            <h1>{stockData.basicInfo.longName}</h1>
                            <DashboardGrid stockData={stockData} />
                        </div>
                    </DashboardGridContainer>
                </VerticalAlignContent>
            </VerticalAlignContainer>
        )
    }


    return (
        <VerticalAlignContainer className="welcome-section">
            <VerticalAlignContent>
                <div className="welcome-hero">
                    <h1>Get started with Stock Analysis</h1>

                    <div>
                        <div id="stock-analysis-dashboard-title">
                            STOCK ANALYSIS DASHBOARD
                        </div>

                        {isLoading ? (
                            <DNA
                                visible={true}
                                height="80"
                                width="80"
                                ariaLabel="dna-loading"
                                wrapperClass="dna-wrapper"
                            />
                        ) : (
                            <div>
                                <div id="stock-analysis-dashboard-subtitle">
                                    Put in a Stock symbol you would like to analyze(e.g MSFT)
                                </div>

                                <input
                                    value={stockSymbol}
                                    onChange={e => setStockSymbol(e.target.value)}
                                />

                                <button
                                    className="stock-analysis-dashboard-button"
                                    onClick={runStockAnalysis}
                                >
                                    Analyze
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </VerticalAlignContent>
        </VerticalAlignContainer>
    )
}

export default stockAnalysisDashboard

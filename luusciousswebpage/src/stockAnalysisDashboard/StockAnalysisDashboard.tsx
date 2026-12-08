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
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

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
            <VerticalAlignContainer className={`dashboard-page ${theme}-theme`}>
                <VerticalAlignContent>
                    <DashboardGridContainer className="dashboard-shell">
                        <div>
                            <div className="dashboard-header">
                                <div className="dashboard-heading">
                                    <div onClick={goBack}>Back</div>
                                    <h1>{stockData.basicInfo.longName}</h1>
                                    <span style={{
                                        display: 'inline-block',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        letterSpacing: '1px',
                                        padding: '5px 9px',
                                        borderRadius: '4px',
                                        backgroundColor: '#fff3cd',
                                        color: '#856404',
                                        marginTop: '6px'
                                    }}>
                                        DEMO DATA
                                    </span>
                                </div>

                                <button
                                    className="theme-toggle"
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                                >
                                    {theme === 'dark' ? '☀️' : '🌙'}
                                </button>
                            </div>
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

                    {isLoading ? (
                        <DNA
                            visible={true}
                            height="80"
                            width="80"
                            ariaLabel="dna-loading"
                            wrapperClass="dna-wrapper"
                        />
                    ) : (
                        <div className="welcome-content">
                            <p className="welcome-subtitle">
                                Enter a stock symbol to explore its performance and insights.
                            </p>

                            <div className="welcome-form">
                                <input
                                    className="welcome-input"
                                    type="text"
                                    placeholder="e.g. MSFT"
                                    value={stockSymbol}
                                    onChange={e => setStockSymbol(e.target.value)}
                                />

                                <button
                                    className="stock-analysis-dashboard-button"
                                    onClick={runStockAnalysis}
                                >
                                    Analyze <span>→</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </VerticalAlignContent>
        </VerticalAlignContainer>

    )
}

export default stockAnalysisDashboard

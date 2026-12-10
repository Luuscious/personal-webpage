import styled from 'styled-components'


export async function analyzeStock(stockSymbolToAnalyze: string) {
    if (stockSymbolToAnalyze.trim().length === 0) {
        alert("You must enter a ticker symbol before running the analysis")
        return
    }

    const url = 'https://text-analysis-tool-iwxv.onrender.com/analyze-stock/' + stockSymbolToAnalyze.trim().toUpperCase()

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Backend returned ${response.status}: ${response.statusText}`)
        }

        const data = await response.json()
        return data

    } catch (error) {
        console.error('Stock analysis failed:', error)
        alert('Unable to retrieve stock analysis. Please check your connection and try again.')
        return
    }
}

export const PrimaryColor = '#7495a8'

export const VerticalAlignContainer = styled.div`
    width: 100%;
    min-height: 100vh;
    display: table;
    
`

export const VerticalAlignContent = styled.div`
    display: table-cell;
    vertical-align: middle;
`

export const DashboardGridContainer = styled.div`
    width: 80%;
    margin: 0 auto;
`

export const DashboardGridContent = styled.div`
    background-color: white;
    border-radius: 5px;
    padding: 15px;
    box-sizing: border-box;
    display: flex;
    align-items: stretch;
`
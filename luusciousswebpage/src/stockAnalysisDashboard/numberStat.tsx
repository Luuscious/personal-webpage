import styled from 'styled-components'
// import { PrimaryColor } from './stockAnalysisDashboard'
import numabbr from 'numabbr'

const NumberDisplay = styled.div`
    color: var(--text-primary);
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.5px;
`

const LabelDisplay = styled.div`
    color: var(--text-secondary);
    font-size: 9px;
    font-weight: 500;
`

const NumberStatContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 6px;
    flex: 1;
`

function NumberStat({ value, label, center = false }: { value: number, label: string, center?: boolean }) {
    return (
        <NumberStatContainer style={{ alignItems: center ? 'center' : 'flex-start' }}>
            <NumberDisplay><div>{numabbr(value)}</div></NumberDisplay>
            <LabelDisplay><div>{label}</div></LabelDisplay>
        </NumberStatContainer>
    );
}

export default NumberStat

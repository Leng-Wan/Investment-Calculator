import {calculateInvestmentResults, formatter} from '../util/investment.js'
export default function Results({inputData})
{
    const finalData = calculateInvestmentResults(inputData)
    const initialInvestment = inputData.initialInvestment
    return (
        <div id="result">
        <table style={{width: '100%'}}>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest(Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
    {finalData.map(data => {
        const totalInterest = data.valueEndOfYear - initialInvestment - (data.annualInvestment * data.year)
        const investedCapital = initialInvestment + (data.annualInvestment * data.year)

        return (
            <tr key={data.year}>
                <td>{data.year}</td>
                <td>{formatter.format(data.valueEndOfYear)}</td>
                <td>{formatter.format(data.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(investedCapital)}</td>
            </tr>
        )
    })}
</tbody>
            </table>
        </div>
    )
}
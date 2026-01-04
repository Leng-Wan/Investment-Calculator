export default function UserInput({inputData,onClick})
{ 
    return(
        <div id="user-input">
            <div className="input-group">
                <p>
                    <label>Initial Investment</label>
                    <input 
                        type="number" 
                        onChange={(e)=> onClick("initialInvestment", e.target.value)}
                        required
                        value={inputData.initialInvestment}
                    />
                </p>
                <p>
                    <label>Annual Investment</label>
                    <input 
                        type="number" 
                        onChange={(e)=> onClick("annualInvestment", e.target.value)}
                        required
                        value={inputData.annualInvestment}
                    />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label>Expected Return</label>
                    <input 
                        type="number" 
                        onChange={(e)=> onClick("expectedReturn", e.target.value)}
                        required
                        value={inputData.expectedReturn}
                    />
                </p>
                <p>
                    <label>Duration</label>
                    <input 
                        type="number" 
                        onChange={(e)=> onClick("duration", e.target.value)}
                        required
                        value={inputData.duration}
                    />
                </p>
            </div>

        </div>
    )
}
import './index.css'

const MoneyDetails = (props) => {
    const {balanceAmount, incomeAmount, expensesAmount} = props
    return(
        <div className="bg-container">
            <div className="your-balance-container">
                <img src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png" 
                className="balance-img" alt=" balance"/>
                <div className="balance-details">
                    <p className="your-balance">Your Balance</p>
                    <p className="balance-amount" data-testid="balanceAmount">Rs {balanceAmount}</p>
                </div>
            </div>

            <div className="income-container">
                <img src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png" 
                className="income-img" alt=" income"/>
                <div className="income-details">
                    <p className="detailed-heading">Your Income</p>
                    <p className="detailed-text" data-testid="incomeAmount">Rs {incomeAmount}</p>
                </div>
            </div>
             <div className="expenses-container">
                <img
                src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
                alt="expenses"
                className="details-img"
                />
                <div>
                <p className="detailed-heading">Your Expenses</p>
                <p className="detailed-text" data-testid="expensesAmount">
                    Rs {expensesAmount}
                </p>
                </div>
      </div>

        </div>
    )
}
export default MoneyDetails
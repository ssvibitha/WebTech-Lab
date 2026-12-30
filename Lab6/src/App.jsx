import { useState } from "react";

import "./App.css";



function App() {

  const [amount, setAmount] = useState("");

  const [rate, setRate] = useState("");

  const [tenure, setTenure] = useState("");



  const [emi, setEmi] = useState("");

  const [totalPayment, setTotalPayment] = useState("");

  const [totalInterest, setTotalInterest] = useState("");



  function calculateEMI() {

    const P = Number(amount);

    const R = Number(rate) / 12 / 100;

    const N = Number(tenure) * 12;



    if (P <= 0 || R <= 0 || N <= 0) {

      alert("Please enter valid values");

      return;

    }



    const monthlyEMI =

      (P * R * Math.pow(1 + R, N)) /

      (Math.pow(1 + R, N) - 1);



    const total = monthlyEMI * N;

    const interest = total - P;



    setEmi(monthlyEMI);

    setTotalPayment(total);

    setTotalInterest(interest);

  }



  function reset() {

    setAmount("");

    setRate("");

    setTenure("");

    setEmi("");

    setTotalPayment("");

    setTotalInterest("");

  }



  return (

    <div className="container">

      <div className="calculator">



        <h1>Loan EMI Calculator</h1>



        <div className="form">



          <label>Loan Amount</label>

          <input

            type="number"

            placeholder="Enter loan amount"

            value={amount}

            onChange={(e) => setAmount(e.target.value)}

          />



          <label>Annual Interest Rate (%)</label>

          <input

            type="number"

            placeholder="Enter interest rate"

            value={rate}

            onChange={(e) => setRate(e.target.value)}

          />



          <label>Loan Tenure (Years)</label>

          <input

            type="number"

            placeholder="Enter tenure"

            value={tenure}

            onChange={(e) => setTenure(e.target.value)}

          />



          <div className="buttons">

            <button onClick={calculateEMI}>

              Calculate

            </button>



            <button className="reset" onClick={reset}>

              Reset

            </button>

          </div>



        </div>



        {emi !== "" && (

          <div className="result">



            <h2>Result</h2>



            <p>

              <span>Monthly EMI:</span>

              <b>₹ {emi.toFixed(2)}</b>

            </p>



            <p>

              <span>Total Payment:</span>

              <b>₹ {totalPayment.toFixed(2)}</b>

            </p>



            <p>

              <span>Total Interest:</span>

              <b>₹ {totalInterest.toFixed(2)}</b>

            </p>



          </div>

        )}



      </div>

    </div>

  );

}



export default App; 
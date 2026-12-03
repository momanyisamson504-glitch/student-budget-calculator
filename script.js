//get the budget form
const form=document.getElementByld("budgetForm");

//get the result section
const result=document.getElementById("result");

//listen for form submission
form.addEventListener("submit",function(event){

    event.preventDefault();
    const name=
    document.getElementById("studentName").value;

    const allowance= Number(
        document.getElementById("aloowance"). value);

        const rent=
    Number(document.getElementById("rent").value);
        const food=
    Number(document.getElementById("food").value);
        const transport=
    Number(document.getElementById("transport").value);
        const internet=
    Number(document.getElementById("internent").value);
        const other=
    Number(document.getElementById("other").value);
    
    const expenses=[rent,food,transport,internet,other];

    if(allowance<0||expenses.some(amount=>amount<0)){
        alert("Please enetr valid positive amounts.");
        return;
    }

    const totalExpenses=rent+food+transport+internet+other;

    const balance=allowance-totalExpenses;

    const percentage=allowance>0
       ?(totalExpenses/allowance)*100:0;

       let status;

       if(balance>0){
          status="within Budger";
       }else if(balance===0){
          status="Budget Fully Used";
       } else {
        status="over budget";
       }

       result.innerHTML=`      
       <h3>Budget Results</h3>
           <p>Student: <span id="resultName"></span></p>

           <p>Total Expenses: ksh$
      {totalEpenses.toFixed(2)}</p>
      
          <p>Reamining Balance: ksh ${balance.toFixed(2)}
     </p>
          <p>percentage spent:${percentage.toFixed(1)}%</p>

              <h3>${status}</h3>`;
              
              document.getElementByld("resultName").textContent=name;
             

    });
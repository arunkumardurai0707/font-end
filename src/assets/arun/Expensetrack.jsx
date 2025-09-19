import { useEffect, useState } from "react";
import Expenseform from "./Expenseform";
import Expenselist from "./Expenselist";
import Summary from "./Summary";
import axios from "axios";




export default function ExpenseTrack() {
  const [expenses, setExpenses] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);

  useEffect(() => {
  axios.get('https://backend-1-m9pj.onrender.com/api')
    .then(response => {
      console.log("Test response:", response.data);
    })
    .catch(error => {
      console.error("Fetch error:", error);
    });
}, []);


  const addExpense = (title, amount, id = null) => {
    if (id) {
      axios.put(`https://backend-1-m9pj.onrender.com/api/${id}`, { title, amount: Number(amount) })
        .then((res) => {
          const updatedList = expenses.map((exp) =>
            exp._id === id ? res.data : exp
          );
          setExpenses(updatedList);
          setItemToEdit(null);
        })
        .catch((err) => console.error("Update error:", err));
    } else {
      // ✅ Correct new data object
      axios.post('https://backend-1-m9pj.onrender.com/post/api', { title, amount: Number(amount) })
        .then(response => {
          setExpenses([...expenses, response.data]); // ✅ Add new item
        })
        .catch(error => {
          console.error("Add error:", error);
        });
    }
  };

  const deleteExpense = (id) => {
    axios.delete(`https://backend-1-m9pj.onrender.com/api/${id}`)
      .then(() => setExpenses(expenses.filter((exp) => exp._id !== id)))
      .catch((err) => console.error("Delete error:", err));
  };

  return (

     
   
    <div className="expense-container">
      <h1>Expense Tracker</h1>
      <Expenseform
        addExpense={addExpense}
        itemToEdit={itemToEdit}
        setItemToEdit={setItemToEdit}
      />
      <Summary expenses={expenses} />
      <Expenselist
        expenses={expenses}
        deleteExpense={deleteExpense}
        editExpense={setItemToEdit}
      />
    </div>
  );
}

import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { ExpenseFilter } from "./components/ExpenseFilter";
//import { testData } from "./data/setValues";
import { useState } from "react";
import type { Expense } from "./data/setValues";


export default function App() {

  const [data, setData] = useState<Expense[]>([]);
  const [selected_category, setSelected_category] = useState('');

  const visible_expenses = selected_category ? data.filter(each_data => (each_data.Category === selected_category)) : data;
  
  
  return (
    <h1>
      <ExpenseForm input_data = {(input : Expense) => setData([...data, {...input, id : data.length+1}])}/>
      <ExpenseFilter onSelect={(selected_category) => setSelected_category(selected_category)}/>
      <ExpenseList 
        expenses={visible_expenses}
        onDelete={(id) =>{
          if(!id) return;
          setData(data.filter((each_data) => each_data.id !== id))
        }
      }
      />
    </h1>
  );
}

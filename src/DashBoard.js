import React, { useEffect, useState } from 'react'
import './DashBoard.css'
import {PieChart , Pie, Cell, Tooltip, Legend} from 'recharts'
import { getBudget } from './services/budgetservice'
import {getTransaction} from './services/trancservice'

const DashBoard = () => {
  const [budgets,setBudgets] = useState([])
  const [transactions,setTransactions] = useState([])

  useEffect(() => {
      fetchBudget()
      fetchTransaction()
  },[])

  const fetchBudget = async () => {
    try{
      const response = await getBudget()
      const b = response.data[0]
      if(b){
        setBudgets(b)
        
        /* setFoodBudget(b.foodBudget)
        setRentBudget(b.rentBudget)
        setBillsBudget(b.billsBudget) */
      }
    }
    catch(err){
      console.log(err.message)
      alert("Can't reach the server")
    }
  }

  const fetchTransaction = async () => {
    try{
      const response = await getTransaction()
      setTransactions(response.data)
    }
    catch(err){
      console.log(err.message)
      alert("Can't reach the server")
    }
  }

  const recentTransactions = [...transactions].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0,5)

  const today = new Date();
  const dateString = today.toLocaleDateString();

  const income = budgets.income || 0
  const expense = 30000
  const balance = income - expense


  const pieData = [
  { name: 'Income', value: income },
  { name: 'Expense', value: expense },
  { name: 'Balance', value: balance },
  ];

  const COLORS = ['#635bff', '#f97316', '#10b981'];


  return (
     <div className="dashboard">
      <header>
        <h1>Today is {dateString}</h1>
      </header>
        <h1>DashBoard</h1>

      <div className='dashboard-badges'>
        <div className='box'>
          Total Income
          {income}
        </div>
        <div className='box'>
          Total Expense
          {expense}
        </div>
        <div className='box'>
          Balance
          {balance}
        </div>
      </div>



      <PieChart width={400} height={400}>
        <Pie
          data={pieData}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>


      <h1>Recent Transactions</h1>
      
      
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {recentTransactions.map((transaction) => (
          <tr key={transaction.id}>
            <td>{transaction.category}</td>
            <td>{transaction.amount}</td>
            <td>{transaction.description}</td>
          </tr>
          ))} 
          
        </tbody>
      </table>
    </div>
  )
}

export default DashBoard

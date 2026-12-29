import { useEffect, useMemo, useState } from 'react'
import {PieChart, Pie, Cell, Tooltip, Legend,
        BarChart, Bar, XAxis, YAxis, CartesianGrid,
        LineChart, Line, ResponsiveContainer } from 'recharts'

import {getTransaction} from './services/trancservice'

const Reports = () => {
  const d = new Date()
  const[monthYear,setMonthYear] = useState(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}`)
  const[transactions,setTransactions] = useState([])

  useEffect(() =>{
    fetchTransaction()
  },[]
  )

  const fetchTransaction = async() =>{
    try{
      const response = await getTransaction();
      setTransactions(response.data)
    }
    catch(err){
      console.log(err.message)
      alert("Can't reach the server")
    }
  }

  //Filter for Pie Chart and Bar Chart

  const monthTransaction = useMemo(() => {
    return transactions.filter(
      (transaction) =>
        transaction.type === "expense"
        //transaction.date?.startsWith(monthYear)
    )
  },[transactions])

  //Pie Chart
  const categoryData = Object.values(
    monthTransaction.reduce((totals,transaction) => {
      const category = transaction.category
      totals[category] ??= {name : category, value : 0}
      totals[category].value += Number(transaction.amount) || 0;
      return totals;
    },{})
  )

  /* const categoryData = [
    {name: 'Food', value: 500},
    {name: 'Rent', value: 600},
    {name: 'Bills', value: 700},
    {name: 'Others', value: 800}
  ] */

  //Bar Chart
  /* const weeklyData = [
    {name: "week1", spent: 300},
    {name: "week2", spent: 700},
    {name: "week3", spent: 200},
    {name: "week4", spent: 800}
  ]
 */
  const weeklyData = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"].map(
    (name, index) => ({name, spent: 0, index})
  )

  monthTransaction.forEach((transaction) => {
    const day = new Date(`${transaction.date}T00:00:00`).getDate()
    const weekIndex = Math.floor((day - 1) / 7)
    weeklyData[weekIndex].spent += Number(transaction.amount) || 0;
  })

  //Line Chart
  /* const trendData = [
    {day: "07", amount: 10},
    {day: "14", amount: 700},
    {day: "21", amount: 200},
    {day: "28", amount: 300}
    
  ] */

  const trendData = Object.values(
    monthTransaction.reduce((totals,transaction) => {
      const day = transaction.date.slice(-2)
      totals[day] ??= {day, amount: 0}
      totals[day].amount += Number(transaction.amount) || 0
      return totals;
    },{})
  ).sort( (a , b) => Number(a.day) - Number(b.day))

  

  const COLORS = ['#635bff', '#f97316', '#10b981', '#f59e0b']

  return (
    <div>
        <h1>Reports</h1>  
        <input 
          type="month"
          value={monthYear}
          onChange={(event) => setMonthYear(event.target.value)}
        />


        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data = {categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              label
            >
            {categoryData.map((_,i) => (
              <Cell key={i} fill = {COLORS[i % COLORS.length]}/>
            ))}
            </Pie>
            <Tooltip/>
            <Legend />
          </PieChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="name"/>
            <YAxis /> 
            <Tooltip />
            <Legend />
            <Bar dataKey="spent" fill='#635bff'/>

          </BarChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="day"/>
            <YAxis /> 
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="amount" stroke='#10b981' strokeWidth={2}/>

          </LineChart>
        </ResponsiveContainer>


    </div>
  )
}

export default Reports
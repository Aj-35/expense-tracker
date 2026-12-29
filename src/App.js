import './App.css';
import { useState } from 'react';
import { Routes , Route} from 'react-router-dom'
import Login from './Login';
import Home from './Home';
import Register from './Register';
import Sidebar from './Sidebar';
import DashBoard from './DashBoard';
import Budgets from './Budgets';
import Transactions from './Transactions';
import Reports from './Reports';
import Settings from './Settings';
import ProtectedRoute from './ProtectedRoute';

function App() {

  const[count,setCount] = useState(0);
  const[amount,setAmount] = useState(0)

  //Sidebar
  const [isOpen,setIsOpen] = useState(false);
  const togglesidebar = () => setIsOpen(!isOpen)
  const closeSidebar = () => setIsOpen(false)

  const handleminus = () => {
    setCount(count - 1);
  }

  const handleAdd = () =>{
    setCount(count + 1);
  };

  return (
    <div className="App">
      
      <Sidebar isOpen={isOpen} closeSidebar = {closeSidebar} togglesidebar = {togglesidebar}/>

      <main className = 'content-area' onClick={closeSidebar}>
      <Routes>
        <Route path='/dashboard' element = { <ProtectedRoute > <DashBoard /> </ProtectedRoute>}/>
        <Route path='/budgets' element = { <ProtectedRoute> <Budgets/> </ProtectedRoute>}/>
        <Route path='/transactions' element = { <ProtectedRoute> <Transactions amount = {amount} setAmount = {setAmount}/> </ProtectedRoute>}/>
        <Route path='/reports' element = {<ProtectedRoute > <Reports /> </ProtectedRoute>}/>
        <Route path='/settings' element = {<ProtectedRoute> <Settings /> </ProtectedRoute>}/>

        <Route path='/login' element = {<Login />}/> 
        <Route path='/'  element= {
          <Home
          handleminus = {handleminus}
          handleAdd = {handleAdd} 
          count = {count}
          />}/>

        <Route path='/register' element = {
          <Register/>
        }
        />
      </Routes>
      </main>



     
    </div>
  );
}

export default App;

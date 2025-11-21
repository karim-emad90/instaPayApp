
import 'animate.css';
import TransactionsPage from './pages/TransactionsPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';

export default function App() {

  
  return (
     <BrowserRouter>
   <Routes>
     <Route path='/' element={<TransactionsPage/>}></Route>
     <Route path="/login" element={<LoginPage/>}></Route>
  </Routes>
 </BrowserRouter>
  )
}

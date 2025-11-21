
import moment from "moment";
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function TransactionsPage() {
 const[userInfo,setUserInfo] = useState({
    userName:'Karim Emadeldin'
  });

  const[balance,setBalance] = useState(0);

  const[balanceIndex,showBalanceIndex] = useState(false);
  const [balanceButton,showBalanceButton] = useState(false);
  const [clearButton, showClearButton] = useState(false);
  const [logginButton, toggleLoginButton] = useState(false);
  const [hasLogged,setHasLogged] = useState(false);

  const inputAmount = useRef();
  const [transactions,setTransactions] = useState([]);
  const [transactionsIndex, setTransactionsIndex] = useState(false);
  const navigate = useNavigate();

  const showBalance = () => {
    balanceIndex ? showBalanceIndex(false) : showBalanceIndex(true)
  }

  useEffect(()=>{
    let hasLogged = sessionStorage.getItem('hasLogged') || localStorage.getItem('hasLogged');
    if(hasLogged == 'true'){
      setHasLogged(true);
      showBalanceIndex(true);
        let balanceFromLocalStoarge = +localStorage.getItem('balance') || 0;
    let recievedTransactions = JSON.parse(localStorage.getItem('transactions'))|| [];
    setBalance(balanceFromLocalStoarge);
    setTransactions(recievedTransactions);
    toggleLoginButton(true);
    showClearButton(true);
    }else{
       setHasLogged(false);
       showBalanceIndex(false);
       setUserInfo({userName:'User, Welcome back!'});
       toggleLoginButton(false);
       showBalanceButton(false);
       showClearButton(false);

      //  navigate('/');}
    }
   
    
  },[])

  const handleTransactions = () => {
     if(hasLogged == true){
          let recievedTransactions = JSON.parse(localStorage.getItem('transactions'))|| [];
          setTransactions(recievedTransactions);
          setTransactionsIndex(!transactionsIndex);
     }else{
      Swal.fire({
        icon: 'error',
        title:'You need to login first!'
      })
     }
  }

  const processDeposit = () => {
    let depositAmount = +inputAmount.current.value;
    if((isNaN(depositAmount))){
      alert('You cannot use any string in transactions,please deal with numbers!')
    }

    else if(depositAmount <= 0){
      alert('Please enter amount greater than 0!')
      inputAmount.current.value ='';
    }
    else{
       let newBalance = balance + depositAmount;
       let dateNow = moment();
       let dateFormat = dateNow.format('YYYY-MM-DD');
       console.log(dateFormat);

       setBalance(newBalance);
       
       let newDeposit = {beforeBalance:balance, amount:depositAmount, type:'Deposit', afterBalance: depositAmount + balance ,date:dateFormat };
       let copy = [...transactions];
       copy.push(newDeposit);
       setTransactions(copy);
       localStorage.setItem('balance',newBalance);
       localStorage.setItem('transactions',JSON.stringify(copy));
       
       inputAmount.current.value = '';
    }
    
  }

  const processWithdraw = () => {
   let withdrawAmount = +inputAmount.current.value;
   if((isNaN(withdrawAmount))){
      alert('You cannot use any string in transactions,please deal with numbers!')
    }
   else if(withdrawAmount <= 0 || inputAmount.current.value == ''){
      alert('Please enter amount greater than 0!')
      inputAmount.current.value ='';
   }
   else if(withdrawAmount <= balance && withdrawAmount > 0){
    let newBalance = balance - withdrawAmount;
    let dateNow = moment();
    let dateFormat = dateNow.format('YYYY-MM-DD');

    setBalance(newBalance);
    let newWithdraw = {beforeBalance:balance, amount:withdrawAmount, type:'Withdraw', afterBalance: balance - withdrawAmount ,date:dateFormat };
       let copy = [...transactions];
       copy.push(newWithdraw);
       setTransactions(copy);
       localStorage.setItem('transactions',JSON.stringify(copy));
       localStorage.setItem('balance', newBalance);
       inputAmount.current.value = '';
   } 
   else{
    alert('You cant withdraw money graeter than total balance!');
    inputAmount.current.value = '';
   }
  }

  const clearAllTransactions = () => {
    Swal.fire({
      title:'Are you want to clear all transactions?',
      showConfirmButton: true,
      confrimButtonText: 'Delete All',
      showDenyButton:true,
      denyButtonText:'Keep Data',
    }).then((res)=>{
        if(res.isConfirmed){
            localStorage.removeItem('transactions');
            let copy = [...transactions];
            copy.length = 0;
            setTransactions(copy);
        }
    })
    
    
  }

  // const handleLogout = ()=> {
  //   localStorage.removeItem('hasLogged');
  //   navigate('/');
  // }

  const handleLogin = ()=> {
    
    toggleLoginButton(!logginButton);
    if(logginButton){
         setHasLogged(false);
       showBalanceIndex(false);
       setUserInfo({userName:'User, Welcome back!'});
       toggleLoginButton(false);
       showBalanceButton(false);
       showClearButton(false);
    }else{
      navigate('/login');
    }
    console.log(localStorage.getItem('hasLogged'));
    

  }
  return (
    <div className="w-full h-dvh bg-gray-900 flex px-20 pt-10 flex-col gap-3 rounded-xl overflow-y-auto max-h-dvh">
      <div className="conatiner w-full flex flex-col gap-3   ">
        <section className="w-full flex justify-between">
            <h3>Hello, {userInfo.userName}</h3>
            <button onClick={handleLogin} className={`btn btn-${logginButton ? 'error':'success'}`}>{logginButton ? 'Logout': 'Login'}</button>
        </section>
         
         <h2>Balance: {balanceIndex ? balance : '*****'}</h2>
       
       
       <section className="w-full  flex flex-col lg:flex-row gap-3 mb-5">
           
           {
            balanceButton &&(
              <button className="btn btn-primary w-full lg:w-1/10 mr-5" 
                   onClick={showBalance}
                   >{balanceIndex ? 'Hide Balance': 'Show Balance'}
                   
           </button>
            )
           }
           

           <button className="btn btn-neutral" onClick={handleTransactions}>{transactionsIndex ? 'Hide Transactions':'Show Transactions'}</button>
           
                   {
                     balanceIndex && (
                      <>
                      <input ref={inputAmount}  type="text" className="input" placeholder="Enter amount" />
                      <button className="btn btn-success" onClick={processDeposit}>Deposit</button>
                       <button className="btn btn-warning" onClick={processWithdraw}>Withdraw</button>
                       </>
                     )
                   }
            {
              clearButton && (
                <button className="btn btn-error justify-self-end " onClick={clearAllTransactions}>Clear All</button>
              )
            }
          
           
       </section>

       {transactionsIndex && (
            transactions.length == 0 ? <div><h1>There is no data to show!</h1></div>:
            (
              
    <div  className=" w-full overflow-x-scroll">
         <table className="table">
        <thead>
          <tr>
            <td>#</td>
            <td>Before Balance</td>
            <td>Amount</td>
            <td>Type</td>
            <td>After Balance</td>
            <td>Date</td>
          </tr>
        </thead>
        
        <tbody>
          {transactions.map((ele, index) => {
                return(
          
           <tr>
            <td>{index + 1}</td>
            <td>{ele.beforeBalance}</td>
            <td>{ele.amount}</td>
            <td><button className={ele.type == 'Deposit' ? 'btn btn-success w-[100px]':'btn btn-error w-[100px]'}>{ele.type}</button></td>
            <td>{ele.afterBalance}</td>
            <td>{ele.date}</td>
          </tr>
           
      
                )})}
        </tbody>
       </table>
    </div>
      
        )
        )}
           
                  
            
            
       

      </div>
      
    </div>
  )
}

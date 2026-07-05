import logo from './logo.svg';
import './App.css';
import Renderlists from './Renderlists';

function App() {

  // ------------- Using If statement ------------------

  let number=-1;

  //   const CheckNumber=()=>{
  //     if(number>0)
  //     {
  //       return <h1>Positive Number</h1>
  //     }
  //     else if (number<0)
  //     {
  //       return <h1>Negative Number</h1>
  //     }
  //     else
  //     {
  //       return <h1>Zero</h1>
  //     }
  //   };


    // -------- Login Check ---------
  
    let isLoggedIn=true;
  return (
    <div className="App">
       {/* <CheckNumber />  (for if statement) */}

      {number>0?<h1>Positive</h1>:number<0?<h1>Negative</h1>:<h1>Zero</h1>}

      {isLoggedIn?<h1>Welcome to website</h1>:<h1>Please Login</h1>}

    </div>
  );
}

export default App;

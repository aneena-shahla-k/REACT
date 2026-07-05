import logo from './logo.svg';
import './App.css';
import Swa1 from 'sweetalert2';

function App() {
  
  const handleAlertClick=()=> {
    Swa1.fire('This is an alert Dialogue box');
  }

  const handleConfirmClick=()=>{
    Swa1.fire({
      title: 'Are you Sure??',
      text: 'You won\'t be able to revert this !',
      icon: 'Warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
      reverseButtons: true
    }).then((result)=>{
      if(result.isConfirmed){
        Swa1.fire('Deleted!', 'Your file has been deleted.', 'Success')
      }else if(result.dismiss===Swa1.DismissReason.cancel){
        Swa1.fire('Cancelled', 'Your file is safe:)', 'error');
      }
    });
  };

  const handlePromptClick=()=>{
    Swa1.fire({
      title: 'Enter your name',
      input: 'text',
      inputLabel: 'Name',
      inputPlaceholder: 'Enter your name',
      showCancelButton: true,
      inputValidator:(value)=>{
        if(!value){
          return 'You need to enter a name';
        }
      }
    }).then((result)=>{
      if(result.isConfirmed){
        Swa1.fire(`Hello ${result.value}!`);
      }
    });
  };

  const handleSuccessClick=()=>{
    Swa1.fire('Success!', 'Your action has been completed', 'success');
  };
  const handleErrorClick=()=>{
    Swa1.fire('Error!', 'Something went wrong', 'error');
  };
  const handleWarningClick=()=>{
    Swa1.fire('Warning!', 'Please be careful', 'warning');
  };
  const handleInfoClick=()=>{
    Swa1.fire('Info!', 'This is an informative message', 'info')
  };
  const handleQuestionClick=()=>{
    Swa1.fire({
      title: 'Are you sure?',
      text: 'Do you want to continue?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No'
    }).then((result)=>{
      if(result.isConfirmed){
        Swa1.fire('Confirmed', 'You have clicked Yes', 'success');
      }else if(result.dismiss===Swa1.DismissReason.cancel){
        Swa1.fire('Cancelled', 'You have clicked No', 'error');
      }
    });
  };

  return (
    <div>
      <h1>SweetAlert Example</h1>
      <button onClick={handleAlertClick}>Alert Dialogue</button>
      <button onClick={handleConfirmClick}>Confirm Dialogue</button>
      <button onClick={handlePromptClick}>Prompt Dialogue</button>
      <button onClick={handleSuccessClick}>Success Dialogue</button>
      <button onClick={handleErrorClick}>Error Dialogue</button>
      <button onClick={handleWarningClick}>Warning Dialogue</button>
      <button onClick={handleInfoClick}>Info Dialogue</button>
    <button onClick={handleQuestionClick}>Question Dialogue</button>
    </div>
  );


}

export default App;

import  { useState } from 'react'
import './SignUp.css'

const SignUp = () => {
     



    
     const [formdata, setFormdata] = useState({
        firstName: '',
        lastName: '',
        passWord: '',
        userName: '',
        email:''
     })
    
  
     const catchValues = (e) => {
        const dataName = e.target.name;
        const datavalue = e.target.value;

        setFormdata(
            {
                ...formdata, [dataName]: datavalue
            }
        )
     };

     const submit = (e) =>{
        e.preventDefault();
        console.log('My details', formdata)
        setFormdata({
            firstName: '',
            lastName: '',
            passWord: '',
            userName: '',
            email:''
        })
     }
   

  return (
    <div className='sign-up-container'>
       
      <form className='sigup-form'>
         <h1>Sign Up</h1>
         <input type="text" name='firstName' value={formdata.firstName}  onChange={catchValues} placeholder='Enter your first name' required/>
         <input type="text" name='lastName' value={formdata.lastName} onChange={catchValues} placeholder='Enter your last name' required/>
         <input type="password" name="passWord" value={formdata.passWord} onChange={catchValues} placeholder='Enter password' required/>
         <input type="email" name="email" value={formdata.email} onChange={catchValues} placeholder='Enter Your Email' required/>
         <input type="text" name="userName" value={formdata.userName} onChange={catchValues} placeholder='Enter your user name' required/>
         <button onClick={submit}>Submit</button>
         <p>Already have an account? <span style={{fontWeight: '600'}}>Login</span></p>
      </form>
    </div>
  )
}

export default SignUp

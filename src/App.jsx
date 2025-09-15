import  {useState} from 'react'
import SignUp from './components/SignUp'
import ContextUser from './components/ContextUser';
import UserContext from './components/UserContext';

const App = () => {
 
  

   const [user, setUser] = useState("Ozioma");

  return (
    <div className='app'>
      <UserContext.Provider value={user}>
          <SignUp/>
          <ContextUser/>
      </UserContext.Provider >
    </div>
  )
}

export default App

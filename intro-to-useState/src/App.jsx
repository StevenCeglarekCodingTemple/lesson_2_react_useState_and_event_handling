import WelcomeMessage from './components/WelcomeMessage'
import Counter from './components/Counter'
import './App.css'
import UserProfile from './components/UserProfile';
import UserForm from './components/UserForm';

function App() {

  return (
    <>
      <Counter/>

      {/* <WelcomeMessage name='Maria' />
      <WelcomeMessage name='Louis' /> */}

      {/* <UserProfile /> */}

      <UserForm />
    </>
  )
}

export default App;

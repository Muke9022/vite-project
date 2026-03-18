import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, NavLink } from 'react-router-dom';

// Components
import Clockk from './Clock.tsx';
import Counter from './Counter.tsx';
import Todos from './TodoAapp.tsx';
import LiveDisplay from './LiveDispla.tsx';
import BasicForm from './Form+validation.tsx';
import ToggleText from './Toggletext.tsx';
import SimpleForm from './controlledinput.tsx';
import SearchFilter from './filterdItem.tsx';
import CheckoutForm from './CheckoutForm.tsx';
import Tabs from "./CheckoutForm.tsx";
import Tabss from './tabsCompo.tsx';
import RenderList from './renderList.tsx';
import Parent from './parentandchild.tsx';
import TemperatureConverter from './project.tsx';
import UserList from './Fetching.tsx';
import IsEven from './funcct.tsx';
import Occurann from './occurance.tsx';

function App() {
   
  return (
    <div>
      <div>
        <ul>
          <li>
            <NavLink to="/userlist">List</NavLink>
          </li>
          <li>
            <NavLink to="/useradd">Add User</NavLink>
          </li>
        </ul>
      </div>

      <div className="App">
        <Clockk />

        <h1>Lazy Loading</h1>

        {/* All Components */}
        <Counter />
        <Todos />
        <LiveDisplay />
        <BasicForm />
        <ToggleText />
        <SimpleForm />
        <SearchFilter />
        <Tabs />
        <Tabss />
        <RenderList />
        <Parent />
        <UserList />
        <TemperatureConverter />
        <IsEven/>
                <CheckoutForm />

        <Occurann/>

       
      </div>
    </div>
  );
}

export default App;

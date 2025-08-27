import './App.css';
import Home from './pages/Home';
import Collection from './pages/Collection';
import { Routes, Route } from 'react-router-dom';

/*
    Using React Routers to link pages together
*/
export default function App() {
  return (
    <div className='content'>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/collection' element={<Collection/>} />
      </Routes>
    </div>
  )
}



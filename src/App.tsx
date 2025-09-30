import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Sign from './pages/Auth/Sign_up';
import Home from './pages/Home/Home';
import NotFound from './pages/NotFound';
import "./App.css"
import Footer from './components/Footer';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/auth/login' element={<Login />} />
          <Route path='/auth/sign-up' element={<Sign />} />
          <Route path='/footer' element={<Footer />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
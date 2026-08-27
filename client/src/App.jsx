import { Routes, Route } from "react-router-dom";
// import './App.css'
import Customer from './views/customer/Customer.jsx';
import SideBar from './components/layout/SideBar';
import HomePage from './page/home/HomePage.jsx';
import SupplierList from "./views/supply/SupplierList.jsx";
import LoginPage from "./page/login/Login.jsx";
import SignUp from "./page/login/Signup.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage />
          }
        />
        <Route
          path="/customer"
          element={
            <SideBar>
              <Customer />
            </SideBar>
          }
        />
        <Route
          path="/supplier"
          element={
            <SideBar>
              <SupplierList />
            </SideBar>
          }
        />
        <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  )
}

export default App

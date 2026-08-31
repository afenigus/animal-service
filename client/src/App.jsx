import { Routes, Route } from "react-router-dom";
// import './App.css'
import Customer from './views/customer/Customer.jsx';
import SideBar from './components/layout/SideBar';
import HomePage from './page/home/HomePage.jsx';
import SupplierList from "./views/supply/SupplierList.jsx";
import LoginPage from "./page/login/Login.jsx";
import SignUp from "./page/login/Signup.jsx";
import DewormedList from "./views/deworme/dewormed/DewormedList.jsx";
import DewormingList from "./views/deworme/deworming/DewormingList.jsx";
import DeathList from "./views/disease/death/DeathList.jsx";
import DiseaseList from "./views/disease/diseases/DiseaseList.jsx";
import DisinfectList from "./views/disease/disinfectant/DisinfectList.jsx";
import EmrgList from "./views/disease/emergency/EmrgList.jsx";
import GWDL from "./views/disease/goatwithdisease/GWDL.jsx";
import DoctorList from "./views/doctor/DoctorList.jsx";
import GoatList from "./views/goat/goats/GoatList.jsx";
import KidList from "./views/goat/kid/KidList.jsx";
import PFUL from "./views/goat/parenatalfollowup/PFUL.jsx";
import SalesList from "./views/sales/SalesList.jsx";
import VaccinationList from "./views/vaccine/vaccination/VaccinationList.jsx";
import VGL from "./views/vaccine/vaccinegiven/VGL.jsx";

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
        <Route
          path="/deworming"
          element={
            <SideBar>
              <DewormingList />
            </SideBar>
          }
        />
        <Route
          path="/deworming-given"
          element={
            <SideBar>
              <DewormedList />
            </SideBar>
          }
        />
        <Route
          path="/death"
          element={
            <SideBar>
              <DeathList />
            </SideBar>
          }
        />
        <Route
          path="/disease-list"
          element={
            <SideBar>
              <DiseaseList />
            </SideBar>
          }
        />
        <Route
          path="/disinfectant"
          element={
            <SideBar>
              <DisinfectList />
            </SideBar>
          }
        />
        <Route
          path="/emergency"
          element={
            <SideBar>
              <EmrgList />
            </SideBar>
          }
        />
        <Route
          path="/goat-with-disease"
          element={
            <SideBar>
              <GWDL />
            </SideBar>
          }
        />
        <Route
          path="/doctor"
          element={
            <SideBar>
              <DoctorList />
            </SideBar>
          }
        />
        <Route
          path="/goat"
          element={
            <SideBar>
              <GoatList />
            </SideBar>
          }
        />
        <Route
          path="/kid"
          element={
            <SideBar>
              <KidList />
            </SideBar>
          }
        />
        <Route
          path="/prenatal-FollowUp"
          element={
            <SideBar>
              <PFUL />
            </SideBar>
          }
        />
        <Route
          path="/sales"
          element={
            <SideBar>
              <SalesList />
            </SideBar>
          }
        />
        <Route
          path="/vaccination"
          element={
            <SideBar>
              <VaccinationList />
            </SideBar>
          }
        />
        <Route
          path="/vaccination-given"
          element={
            <SideBar>
              <VGL />
            </SideBar>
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

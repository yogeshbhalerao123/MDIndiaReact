import {  Routes, Route, Link } from "react-router-dom";

import Counter from "./Counter";
import Calc from "./Component/calc/calc";
import ClassCounter from "./Component/calc/classcounter";
import { Home } from "./Home/home";
import Todo from "./Component/Todolist";
import { Signin } from "./Sign_in/Signin";
import { SignUp } from "./Sign_in/SignUp";
import { Parent } from "./Sharing/Parent";
import TemperatureApp from "./Temperature/TemperatureApp";
import ShoppingApp from "./Component/Shopping/ShoppingApp";
import { Rcounter } from "./Component/Rcounter/Rcounter";
import { ContextParent } from "./Component/nesting/ContextParent";
import { SumNum } from "./Component/Sumcomp/Sumcomp";
import { Cars } from "./Component/Cars/Cars";

export default function App() {
  return (

      <div>
        {/* Navbar */}
        <nav
          style={{
            display: "flex",
            gap: "20px",
            padding: "10px",
            backgroundColor: "#ddd",
          }}
        >
          <Link to="/">Home</Link>
          <Link to="/calc">Calc</Link>
          <Link to="/counter">Counter</Link>
          <Link to="/classcounter">ClassCounter</Link>
          <Link to="/todo">Todo</Link>
          <Link to="/signin">Signin</Link>
           <Link to="/signup">Sign Up</Link>
            <Link to="/parent">Parent</Link>
            <Link to="/temperature">Temperature</Link>
            <Link to="/shopping">Shoping</Link>
             <Link to="/Rcounter">Rcounter</Link>
             <Link to="/contextparent">ContextParent</Link>
             <Link to="/sumcomp">SumComp</Link>
              <Link to="/cars">Cars</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calc" element={<Calc />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/classcounter" element={<ClassCounter />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/parent" element={<Parent></Parent>} />
          <Route path="/temperature" element={<TemperatureApp></TemperatureApp>} />
          <Route path="/contextparent" element={<ContextParent></ContextParent>} />
          <Route path="/sumcomp" element={<SumNum></SumNum>} />
          <Route path="/cars" element={<Cars></Cars>} />
        </Routes>
      </div>
   
  );
}
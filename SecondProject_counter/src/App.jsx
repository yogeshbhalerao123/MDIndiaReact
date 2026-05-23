import Counter from "./Counter";
import Calc from "./Component/calc/calc";
import ClassCounter from "./Component/calc/classcounter";
import { Home } from "./Home/home";
import Todo from "./Component/Todolist"
export default function App() {
  return (
    <div>
      <Calc />
      <Counter />
      <ClassCounter />
      <Home />
      <Todo />
    </div>
  );
}
import Counter from "./Components/counter";
import Shopping from "./Components/Shopping";
import {BrowserRouter, Routes , Route} from "react-router-dom";
import Home from "./Components/home";


function App() {
  return (
    <div className="main-wrapper" >
      
      {/* <Counter /> */}
      {/* <Shopping/> */}

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/counter" element={<Counter />} />
    <Route path="/shopping" element={<Shopping />} />
  </Routes>


    
    </div>
  );
}

export default App;

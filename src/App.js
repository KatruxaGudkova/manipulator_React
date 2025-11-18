import "./styles.css";

import React, { useState } from "react";
import "./App.css";
import ManipulatorForm from "./components/ManipulatorForm";
import CanvasComponent from "./components/CanvasComponent";

function App() {
  const [formData, setFormData] = useState({
    x0: "0",
    y0: "0",
    x4: "100",
    y4: "100",
    l: "50",
    m: "1",
    n: "100",
    p_u: "0.8",
    q_u: "0.2",
  });

  const [manipulators, setManipulators] = useState([]);
  const [minMoment, setMinMoment] = useState(0);

  const handleFormSubmit = (data, manipulatorsData, minMomentValue) => {
    setFormData(data);
    setManipulators(manipulatorsData);
    setMinMoment(minMomentValue);
  };

  return (
    <div className="app">
      <ManipulatorForm onSubmit={handleFormSubmit} initialData={formData} />
      <CanvasComponent
        formData={formData}
        manipulators={manipulators}
        minMoment={minMoment}
      />
    </div>
  );
}

export default App;

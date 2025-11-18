import React, { useState, useEffect } from "react";
import "./ManipulatorForm.css";

const ManipulatorForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Вызываем алгоритм муравьиной колонии
    const result = antColonyAlgorithm(formData);
    onSubmit(formData, result.manipulators, result.minMoment);
  };

  // Здесь будет реализация алгоритма муравьиной колонии
  const antColonyAlgorithm = (data) => {
    // Временная заглушка - в реальном приложении здесь будет полная реализация
    const mockManipulators = [
      {
        coords: [
          { x: parseFloat(data.x0), y: parseFloat(data.y0) },
          { x: parseFloat(data.x0) + 20, y: parseFloat(data.y0) + 20 },
          { x: parseFloat(data.x0) + 40, y: parseFloat(data.y0) + 30 },
          { x: parseFloat(data.x0) + 60, y: parseFloat(data.y0) + 40 },
          { x: parseFloat(data.x4), y: parseFloat(data.y4) },
        ],
        moment: 150,
      },
    ];

    return {
      manipulators: mockManipulators,
      minMoment: 150,
    };
  };

  return (
    <form
      id="coordinates-form"
      className="coordinates-form"
      onSubmit={handleSubmit}
    >
      <div className="title_text">
        <p>
          Определение оптимального <br />
          положения звеньев манипулятора <br />
          используя вероятностный алгоритм
        </p>
      </div>

      {[
        { id: "x0", label: "Координата X начальной точки фиксации:" },
        { id: "y0", label: "Координата Y начальной точки фиксации:" },
        { id: "x4", label: "Координата X конечной точки схвата:" },
        { id: "y4", label: "Координата Y конечной точки схвата:" },
        { id: "l", label: "Длина одного звена манипулятора:" },
        { id: "m", label: "Масса одного звена манипулятора:" },
        { id: "n", label: "Количество манипуляторов:" },
        { id: "p_u", label: "Коэф-т отложения феромона:" },
        { id: "q_u", label: "Коэф-т испарения феромона:" },
      ].map((field) => (
        <div className="form-row" key={field.id}>
          <label htmlFor={field.id}>{field.label}</label>
          <input
            type="text"
            id={field.id}
            name={field.id}
            value={formData[field.id]}
            onChange={handleChange}
          />
        </div>
      ))}

      <button type="submit">ПОСТРОИТЬ МАНИПУЛЯТОР</button>
    </form>
  );
};

export default ManipulatorForm;

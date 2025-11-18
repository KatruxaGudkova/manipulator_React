import React, { useRef, useEffect } from "react";
import "./CanvasComponent.css";

const CanvasComponent = ({ formData, manipulators, minMoment }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Очищаем canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисуем сетку
    drawGrid(ctx, canvas.width, canvas.height, 30);

    // Рисуем манипуляторы
    if (manipulators && manipulators.length > 0) {
      manipulators.forEach((manipulator) => {
        const color =
          manipulator.moment === minMoment
            ? "limegreen"
            : "rgba(128, 128, 128, 0.2)";

        // Рисуем звенья
        for (let i = 0; i < manipulator.coords.length - 1; i++) {
          drawLink(
            ctx,
            manipulator.coords[i].x,
            manipulator.coords[i].y,
            manipulator.coords[i + 1].x,
            manipulator.coords[i + 1].y,
            color
          );
        }

        // Рисуем точки
        manipulator.coords.forEach((coord, index) => {
          drawPoint(
            ctx,
            coord.x,
            coord.y,
            index === 0 ? "magenta" : index === 4 ? "green" : "blue"
          );
        });
      });
    }

    // Рисуем линию OM
    if (formData.x0 && formData.y0 && formData.x4 && formData.y4) {
      drawOM(
        ctx,
        parseFloat(formData.x0),
        parseFloat(formData.y0),
        parseFloat(formData.x4),
        parseFloat(formData.y4)
      );
    }
  }, [formData, manipulators, minMoment]);

  const drawGrid = (ctx, width, height, gridSpacing) => {
    const offsetX = width / 2 - 200;
    const offsetY = height / 2 + 100;

    // Отрисовка линий сетки
    ctx.beginPath();
    ctx.strokeStyle = "#d3d3d3";
    ctx.lineWidth = 1;

    // Вертикальные линии
    for (let x = offsetX; x < width; x += gridSpacing) {
      ctx.moveTo(x, offsetY);
      ctx.lineTo(x, offsetY - height);
    }

    // Горизонтальные линии
    for (let y = offsetY; y > 0; y -= gridSpacing) {
      ctx.moveTo(offsetX, y);
      ctx.lineTo(width, y);
    }

    ctx.stroke();

    // Оси
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    ctx.lineTo(width, offsetY);
    ctx.moveTo(offsetX, offsetY);
    ctx.lineTo(offsetX, 0);
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Подписи
    ctx.fillStyle = "#000";
    ctx.font = "12px Arial";
    ctx.fillText("0, 0", offsetX + 5, offsetY - 5);
    ctx.fillText("X", width - 20, offsetY - 5);
    ctx.fillText("Y", offsetX + 5, 20);
  };

  const drawOM = (ctx, x0, y0, x4, y4) => {
    const offsetX = ctx.canvas.width / 2 - 200;
    const offsetY = ctx.canvas.height / 2 + 100;

    const canvasX = (x) => x + offsetX;
    const canvasY = (y) => offsetY - y;

    // Линия
    ctx.beginPath();
    ctx.moveTo(canvasX(x0), canvasY(y0));
    ctx.lineTo(canvasX(x4), canvasY(y4));
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Точки
    ctx.fillStyle = "magenta";
    ctx.beginPath();
    ctx.arc(canvasX(x0), canvasY(y0), 5, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(canvasX(x4), canvasY(y4), 5, 0, 2 * Math.PI);
    ctx.fill();

    // Подписи
    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText("O", canvasX(x0) - 15, canvasY(y0) - 10);
    ctx.fillText("M", canvasX(x4) + 10, canvasY(y4) + 5);
  };

  const drawLink = (ctx, x1, y1, x2, y2, color) => {
    const offsetX = ctx.canvas.width / 2 - 200;
    const offsetY = ctx.canvas.height / 2 + 100;

    const canvasX = (x) => x + offsetX;
    const canvasY = (y) => offsetY - y;

    ctx.beginPath();
    ctx.moveTo(canvasX(x1), canvasY(y1));
    ctx.lineTo(canvasX(x2), canvasY(y2));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const drawPoint = (ctx, x, y, color) => {
    const offsetX = ctx.canvas.width / 2 - 200;
    const offsetY = ctx.canvas.height / 2 + 100;

    const canvasX = (x) => x + offsetX;
    const canvasY = (y) => offsetY - y;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(canvasX(x), canvasY(y), 3, 0, 2 * Math.PI);
    ctx.fill();
  };

  return (
    <canvas
      ref={canvasRef}
      width={700}
      height={400}
      className="manipulator-canvas"
    />
  );
};

export default CanvasComponent;

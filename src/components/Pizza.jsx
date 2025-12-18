import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas/p001")
      .then((res) => res.json())
      .then((data) => setPizza(data));
  }, []);

  if (!pizza) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2>{pizza.name}</h2>
      <img src={pizza.img} alt={pizza.name} width="300" />
      <p>{pizza.desc}</p>

      <ul>
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>🍕 {ing}</li>
        ))}
      </ul>

      <p className="fw-bold">${pizza.price.toLocaleString()}</p>
      <button className="btn btn-danger">Añadir al carrito</button>
    </div>
  );
};

export default Pizza;
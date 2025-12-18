import PropTypes from "prop-types";

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card pizza-card shadow-sm" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body">
        <h5 className="card-title text-capitalize">{name}</h5>

        <p className="fw-bold mb-1">Ingredientes:</p>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>

        <h6 className="fw-bold">
          Precio: ${price.toLocaleString("es-CL")}
        </h6>

        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-outline-dark btn-sm">
            Ver Más 👀
          </button>
          <button className="btn btn-dark btn-sm">
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

CardPizza.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  ingredients: PropTypes.array.isRequired,
  img: PropTypes.string.isRequired,
};

export default CardPizza;
import "./PersonCard.css";

function PersonCard(props) {

  return (
    <div className="person-card">

      <img
        src={props.image}
        alt={props.name}
        className="person-image"
      />

      <div className="info">

        <p className="name">
          {props.name}
        </p>

        <p className="type">
          {props.egresso
            ? "Egresso/Convidado"
            : "Estudante"}
        </p>

        <p className="status">
          {props.pago
            ? "Confirmado"
            : "Não confirmado"}
        </p>

      </div>

    </div>
  );
}

export default PersonCard;
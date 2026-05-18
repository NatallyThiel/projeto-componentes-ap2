import { useEffect, useState } from "react";

import "./Location.css";

function Location() {

  const [location, setLocation] = useState({});

  const [showLocation, setShowLocation] = useState(false);

  async function getLocation() {

    const response = await fetch(
      "https://viacep.com.br/ws/95560000/json/"
    );

    const data = await response.json();

    setLocation(data);
  }

  useEffect(() => {
    getLocation();
  }, []);

  function handleShowLocation() {
    setShowLocation(!showLocation);
  }
  //faz a alteração do state ao clicar no botão, decorar isso

  return (
    <div className="location-container">

      <button onClick={handleShowLocation}>
        Localização
      </button>

      
      {showLocation && (
        //aqui ele basicamente vai fazer... se showLocation for true ele funciona e apresenta as informações
        <div className="location-info">
          <div>
            <strong>CEP:</strong>
            <p>{location.cep}</p>
          </div>

          <div>
            <strong>CIDADE:</strong>
            <p>{location.localidade}</p>
          </div>

          <div>
            <strong>BAIRRO:</strong>
            <p>{location.bairro}</p>
          </div>

          <div>
            <strong>AV/RUA:</strong>
            <p>{location.logradouro}</p>
          </div>

        </div>
      )}
    </div>
  );
}

export default Location;
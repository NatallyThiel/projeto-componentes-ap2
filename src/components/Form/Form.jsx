import { useState } from "react";

import "./Form.css";

function Form(props) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");

  const [egresso, setEgresso] = useState(false);
  const [pago, setPago] = useState(false);

  function handleSubmit(event) {

    event.preventDefault();

    if (!name || !phone || !image) {
      alert("Preencha todos os campos!");
      return;
    }

    const newPerson = {
      id: Date.now(),

      name: name,
      phone: phone,
      image: image,

      egresso: egresso,
      pago: pago
    };

    props.setPeople((prevPeople) => {

      const updatedPeople = [...prevPeople, newPerson];

      updatedPeople.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      return updatedPeople;
    });

    setName("");
    setPhone("");
    setImage("");

    setEgresso(false);
    setPago(false);
  }

  return (
    <form
      className="form-container"
      onSubmit={handleSubmit}
    >

      <div className="form-group">

        <label>Nome</label>

        <input
          type="text"
          placeholder="Digite o nome"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />

      </div>

      <div className="form-group">

        <label>Telefone</label>

        <input
          type="text"
          placeholder="Digite o telefone"
          value={phone}
          onChange={(event) =>
            setPhone(event.target.value)
          }
        />

      </div>

      <div className="form-group">

        <label>Egresso/Convidado</label>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="egresso"
              checked={egresso === true}
              onChange={() => setEgresso(true)}
            />

            Sim
          </label>

          <label>
            <input
              type="radio"
              name="egresso"
              checked={egresso === false}
              onChange={() => setEgresso(false)}
            />

            Não
          </label>

        </div>

      </div>

      <div className="form-group">

        <label>Pago</label>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="pago"
              checked={pago === true}
              onChange={() => setPago(true)}
            />

            Sim
          </label>

          <label>
            <input
              type="radio"
              name="pago"
              checked={pago === false}
              onChange={() => setPago(false)}
            />

            Não
          </label>

        </div>

      </div>

      <div className="form-group">

        <label>Foto</label>

        <input
          type="text"
          placeholder="URL"
          value={image}
          onChange={(event) =>
            setImage(event.target.value)
          }
        />

      </div>

      <button type="submit">
        Cadastrar
      </button>

    </form>
  );
}

export default Form;
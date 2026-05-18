import { useState } from "react";

import "./App.css";

import Header from "./components/Header/Header";
import Welcome from "./components/Welcome/Welcome";
import Location from "./components/Location/Location";
import PersonCard from "./components/PersonCard/PersonCard";
import Form from "./components/Form/Form";

function App() {

  const [people, setPeople] = useState([]);

  return (
    <div className="container">

      <Header title="Entrevero" />

      <div className="content">

        <Welcome name="Nátally" />

        <Location />

        <div className="main">

          <div className="left">

            {people.map((person) => (
              <PersonCard
                key={person.id}
                name={person.name}
                age={person.age}
                egresso={person.egresso}
                pago={person.pago}
                image={person.image}
              />
            ))}

          </div>

          <div className="right">

            <Form setPeople={setPeople} />

          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
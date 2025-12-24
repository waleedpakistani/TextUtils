import React, { useState, useEffect } from "react";
import { CardImg } from "./components/Cradimg";
import "./components/Card.css";

export function Practice() {
  const [names, setNames] = useState([]);
  const [searchField, setSearchField] = useState("");

  const getData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setNames(data);
  };

  useEffect(() => {
    getData();
  }, []);

  const Data = names.filter((item) =>
    item.name.toLowerCase().includes(searchField.toLowerCase())
  );

  return (
    <div>
      <div className="App">
        <input
          type="search"
          placeholder="Search here"
          onChange={(e) => {
            setSearchField(e.target.value);
          }}
        />
      </div>
      <div className="card-list">
        {Data.map((item) => (
          <div className="card" key={item.id}>
            <CardImg />
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

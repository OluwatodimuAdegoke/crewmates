import React, { useState } from "react";
import supabase from "../client";
import choose from "../assets/choose.png";
const CreateCrew = () => {
  const [crew, setCrew] = useState({
    name: "",
    color: "Red",
    pet: "None",
  });

  const colors = [
    "Red",
    "Blue",
    "Green",
    "Pink",
    "Orange",
    "Yellow",
    "Black",
    "White",
    "Purple",
    "Brown",
    "Cyan",
    "Lime",
  ];
  const pets = ["Dog", "Cat", "Bird", "Hamster", "Robot", "Alien", "None"];

  const createCrew = async (e) => {
    e.preventDefault();
    if (!crew.name) {
      alert("Please enter a name for the CrewMate");
      return;
    }

    await supabase
      .from("Crew")
      .insert({
        name: crew.name,
        color: crew.color,
        pet: crew.pet,
      })
      .select();

    alert("CrewMate created successfully!");
    setCrew({
      name: "",
      color: "Red",
      pet: "None",
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCrew((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };
  return (
    <div className="mt-10 p-5 rounded-lg text-start flex flex-col self-center justify-center align-middle">
      <img
        src={choose}
        alt="React Logo"
        className="w-40 justify-center self-center"
      />
      <h1 className="text-2xl font-bold mb-5 text-center">Edit a CrewMate</h1>
      <form className="flex flex-col justify-start">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={crew.name}
          onChange={handleChange}
          className=" p-2 border rounded-md mt-1 mb-1"
        />
        <br />

        <label htmlFor="color">Color</label>
        <select
          id="color"
          name="color"
          defaultValue={crew.color}
          onChange={handleChange}
          className="w-full p-2 border rounded-md mt-1 mb-4"
        >
          {colors.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>

        <label htmlFor="pet">Pet</label>
        <select
          id="pet"
          name="pet"
          defaultValue={crew.pet}
          onChange={handleChange}
          className="w-full p-2 border rounded-md mt-1 mb-4"
        >
          {pets.map((pet) => (
            <option key={pet} value={pet}>
              {pet}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mb-4"
          onClick={createCrew}
        >
          Create CrewMate
        </button>
      </form>
    </div>
  );
};

export default CreateCrew;

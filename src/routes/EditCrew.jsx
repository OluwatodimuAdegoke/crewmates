import React, { useEffect, useState } from "react";
import supabase from "../client";
import { useParams } from "react-router-dom";

const EditCrew = ({ data }) => {
  const { id } = useParams();
  const [crew, setCrew] = useState({
    name: "",
    color: "",
    pet: "",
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

  const editCrew = async (e) => {
    e.preventDefault();
    if (!crew.name) {
      alert("Please enter a name for the CrewMate");
      return;
    }
    await supabase
      .from("Crew")
      .update({
        name: crew.name,
        color: crew.color,
        pet: crew.pet,
      })
      .eq("id", id);

    alert("CrewMate edited successfully");
    window.location.href = "/gallery";
  };

  const deleteCrew = async (e) => {
    e.preventDefault();
    await supabase.from("Crew").delete().eq("id", id);

    alert("CrewMate deleted successfully");
    window.location.href = "/gallery";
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

  useEffect(() => {
    const loadData = async () => {
      const { data } = await supabase.from("Crew").select().eq("id", id);
      console.log(data[0].name, data[0].color, data[0].pet);
      setCrew({
        name: data[0].name,
        color: data[0].color,
        pet: data[0].pet,
      });
      console.log(crew);
    };
    loadData();
  }, []);
  return (
    <div className="mt-10 p-5 rounded-lg text-start flex flex-col self-center justify-center align-middle">
      <h1 className="text-2xl font-bold mb-5 text-center">Edit a CrewMate</h1>
      <form className="flex flex-col justify-start">
        <label for="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={crew.name}
          onChange={handleChange}
          className=" p-2 border rounded-md mt-1 mb-1"
        />
        <br />

        <label for="color">Color</label>
        <select
          id="color"
          name="color"
          value={crew.color}
          onChange={handleChange}
          className="w-full p-2 border rounded-md mt-1 mb-4"
        >
          {colors.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>

        <label for="pet">Pet</label>
        <select
          id="pet"
          name="pet"
          value={crew.pet}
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
          onClick={editCrew}
        >
          Edit CrewMate
        </button>
        <button
          type="submit"
          className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-blue-600"
          onClick={deleteCrew}
        >
          Delete CrewMate
        </button>
      </form>
    </div>
  );
};

export default EditCrew;

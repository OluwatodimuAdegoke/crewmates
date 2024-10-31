import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import supabase from "../client";
import { Link } from "react-router-dom";

const Cards = ({ data }) => {
  const { id } = useParams();
  const [crew, setCrew] = useState({
    name: "",
    color: "",
    pet: "",
  });

  useEffect(() => {
    const getCrew = async () => {
      const { data } = await supabase.from("Crew").select().eq("id", id);
      setCrew({
        name: data[0].name,
        color: data[0].color,
        pet: data[0].pet,
      });
      console.log(data);
    };
    getCrew();
  }, []);
  return (
    <div>
      <h1>Crew Mate: {crew.name.toLocaleUpperCase()}</h1>
      <div className="p-4 rounded-md text-black relative mt-2 mb-2">
        <div
          style={{
            backgroundColor: crew.color,
            filter: "blur(3px)",
          }}
          className="absolute inset-0 rounded-md"
        ></div>
        <div className="relative z-10 text-start">
          <div className="flex justify-center items-center mb-4"></div>
          <p className="font-bold text-lg">Color: {crew.color}</p>
          <p className="font-bold text-lg">Pet: {crew.pet}</p>
        </div>
      </div>
      <Link to={`/edit/${id}`}>
        <button
          type="submit"
          className="w-full bg-gray-500 text-white p-2 rounded-md mt-2"
        >
          Edit CrewMate
        </button>
      </Link>
    </div>
  );
};

export default Cards;

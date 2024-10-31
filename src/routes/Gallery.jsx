import React, { useEffect } from "react";
import supabase from "../client";
import { Link } from "react-router-dom";
import choose from "../assets/choose.png";
const Gallery = () => {
  const [gallery, setGallery] = React.useState([]);

  useEffect(() => {
    const getGallery = async () => {
      const { data } = await supabase
        .from("Crew")
        .select()
        .order("created_at", { ascending: true });
      setGallery(data);
    };

    getGallery();
  });
  return (
    <div className="flex flex-col items-center">
      <img src={choose} alt="React Logo" className="w-40 mb-4" />
      <h1 className="font-bold mb-4">Your Crewmate Gallery!</h1>
      {gallery.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {gallery.map((crewmate) => (
            <div key={crewmate.id}>
              <Link to={`/cards/${crewmate.id}`}>
                <div className="p-4 rounded-md text-black relative">
                  <div
                    style={{
                      backgroundColor: crewmate.color,
                      filter: "blur(3px)",
                    }}
                    className="absolute inset-0 rounded-md"
                  ></div>
                  <div className="relative z-10 text-start">
                    <div className="flex justify-center items-center mb-4"></div>
                    <p className="font-bold text-lg">Name: {crewmate.name}</p>
                    <p className="font-bold text-lg">Color: {crewmate.color}</p>
                    <p className="font-bold text-lg">Pet: {crewmate.pet}</p>
                  </div>
                </div>
              </Link>
              <Link to={`/edit/${crewmate.id}`}>
                <button
                  type="submit"
                  className="w-full bg-gray-500 text-white p-2 rounded-md mt-2"
                >
                  Edit CrewMate
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;

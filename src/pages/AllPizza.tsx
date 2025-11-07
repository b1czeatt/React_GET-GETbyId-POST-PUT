import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";
import { Link } from "react-router";

const AllPizza = () => {
  const [pizzak, setPizzak] = useState<Array<Pizza>>([]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch(() => toast.error("Pizzak betöltése sikertelen"));
  }, []);

  return (
    <>
      {pizzak.map((p) => (
        <div>
            <Link to={`/pizza/${p.id}`}>
            <h1>{p.nev}</h1>
            <h2>{p.leiras}</h2>
            <img src={`${BACKEND_URL}/kepek/${p.imageUrl}`} width={200}/>
            </Link>
        </div>
        
      ))}
    </>
  );
};
export default AllPizza;

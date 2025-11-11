import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";

const OnePizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza>();
  const navigate = useNavigate();
  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((response) => setPizza(response.data))
      .catch(() => toast.error("Pizza betöltése sikertelen"));
  }, []);

  const deletePizza = () => {
    apiClient
      .delete(`/pizzak/${id}`)
      .then(() => {
        toast.success("Sikeres törlés");
        navigate("/");
      })
      .catch(() => toast.error("Sikertelen!"));
  };
const editPizza = () =>{
  navigate("/edit-pizza/:id")
}
  return (
    <>
      {pizza ? (
        <>
          <h1>{pizza.nev}</h1> <h2>{pizza.leiras}</h2>
          <img src={`${BACKEND_URL}/kepek/${pizza.imageUrl}`} width={200}/>
          <button onClick={editPizza}>Szerkesztés</button>
          <button onClick={deletePizza}>Törlés</button>
        </>
      ) : (
        <>
          <h1>HIBA!!!</h1>
        </>
      )}
    </>
  );
};
export default OnePizza;

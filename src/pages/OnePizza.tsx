import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";

const OnePizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza>();
  useEffect(() => {
    apiClient
      .get(`/pizza/${id}`)
      .then((response) => setPizza(response.data))
      .catch(() => toast.error("Pizza betöltése sikertelen"));
  }, []);

  return(
  <>{pizza? (
    <><h1>{pizza.nev}</h1> <h2>{pizza.leiras}</h2> <img src="" alt="" /></>
  ): (
    <><h1>HIBA!!!</h1></>
  )}</>)

};
export default OnePizza;

import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";

const AllPizza = () => {
  const navigate = useNavigate();
  const [pizzak, setPizzak] = useState<Array<Pizza>>([]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch(() => toast.error("Pizzak betöltése sikertelen"));
  }, []);

  return (
    <>
      <table>
        <thead>
          <th>Név</th>
          <th>Leírás</th>
          <th>Kép</th>
        </thead>
        <tbody>
          {pizzak.map((p) => (
            <tr key={p.id}>
              <td>
                <h1>{p.nev}</h1>
              </td>
              <td>
                <h2>{p.leiras}</h2>
              </td>
              <td>
                  <img src={`${BACKEND_URL}/kepek/${p.imageUrl}`} width={200} />
              </td>
              <td>
                <button onClick={() => navigate(`/pizza/${p.id}`)}>
                  Megtekintés
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
export default AllPizza;

import { useEffect, useState } from "react";
import { api } from "../api.js";

// Charge des données depuis l'API : 3 états à toujours gérer
export default function useApi(chemin) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let annule = false; // composant démonté ?
    setLoading(true);
    setError(null);
    api(chemin)
      .then((d) => !annule && setData(d))
      .catch((e) => !annule && setError(e.message))
      .finally(() => !annule && setLoading(false));
    return () => {
      annule = true;
    };
  }, [chemin]); // relancé si le chemin change

  return { data, loading, error };
}

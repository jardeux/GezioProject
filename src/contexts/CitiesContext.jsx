import { createContext, useContext, useEffect, useReducer } from "react";

const CitiesContext = createContext();
const BASE_URL = "http://localhost:9000";

const initialState = {
  cities: [],
  loading: false,
  currentCity: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "cities/loading":
      return { ...state, loading: true };
    case "cities/loaded":
      return { ...state, cities: action.payload, loading: false };
    case "city/loaded":
      return { ...state, currentCity: action.payload, loading: false };
    case "cities/created":
      return {
        ...state,
        loading: false,
        cities: [...state.cities, action.payload],
      };
    case "cities/deleted":
      return {
        ...state,
        loading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
      };
    default:
      return state;
  }
}
function CitiesProvider({ children }) {
  const [{ cities, loading, currentCity }, dispatch] = useReducer(
    reducer,
    initialState
  );
  console.log(currentCity);

  // ✅ Yeni şehir ekleme
  async function addNewCity(city) {
    try {
      dispatch({ type: "cities/loading" });
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(city),
      });
      if (!res.ok) throw new Error("Failed to add new city");
      const data = await res.json();
      console.log("Yeni şehir eklendi:", data);
      dispatch({ type: "cities/created", payload: data });
    } catch (error) {
      console.error(error);
    }
  }

  // ✅ Şehir silme
  async function handleDelete(id) {
    try {
      dispatch({ type: "cities/loading" });
      const res = await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete city");
      dispatch({ type: "cities/deleted", payload: id });
    } catch (error) {
      console.error(error);
    }
  }

  // ✅ Tüm şehirleri yükleme
  useEffect(() => {
    async function getCities() {
      try {
        dispatch({ type: "cities/loading" });
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch (error) {
        console.log(error);
      }
    }
    getCities();
  }, []);

  // ✅ Tek şehir verisi alma

  async function GetCity(id) {
    dispatch({ type: "cities/loading" });
    try {
      const res = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "city/loaded", payload: data });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        loading,
        GetCity,
        currentCity,
        addNewCity,
        handleDelete,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

// ✅ Custom hook
function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined) {
    throw new Error("useCities must be used within a CitiesProvider");
  }
  return context;
}

export { CitiesProvider, useCities };

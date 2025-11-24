import { createContext, useContext, useReducer } from "react";
import { useNavigate } from "react-router-dom";
const FAKE_USER = {
  name: "Umut",
  email: "umut@example.com",
  password: "qwerty",
  avatar:
    "https://pbs.twimg.com/profile_images/1976017776734085120/W04YRXwp_400x400.jpg",
};
const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "login":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "logout":
      return { ...state, user: null, isAuthenticated: false };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

function FakeAuthProvider({ children }) {
  const navigate = useNavigate();

  function login(email, password) {
    if (FAKE_USER.email === email && FAKE_USER.password === password) {
      dispatch({ type: "login", payload: FAKE_USER });
      navigate("/app");
    }
  }
  function logout() {
    dispatch({ type: "logout" });
  }
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState
  );
  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useFakeAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useFakeAuth must be used within a FakeAuthProvider");
  }
  return context;
}

export { FakeAuthProvider, useFakeAuth };

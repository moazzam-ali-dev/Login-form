import React, { useReducer } from "react";

// Initial State
const initialState = {
  email: "",
  password: "",
  error: "",
  isSubmitting: false,
};

// Reducer Function
function reducer(state, action) {
  switch (action.type) {
    case "INPUT":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "ERROR":
      return {
        ...state,
        error: action.payload,
        isSubmitting: false,
      };
    case "SUBMIT":
      return {
        ...state,
        error: "",
        isSubmitting: true,
      };
    case "SUCCESS":
      return initialState;
    default:
      return state;
  }
}

const LoginForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: "INPUT",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({ type: "SUBMIT" });

    if (!state.email || !state.password) {
      dispatch({
        type: "ERROR",
        payload: "All fields are required!",
      });
      return;
    }

    setTimeout(() => {
      alert("Login successful ✅");
      dispatch({ type: "SUCCESS" });
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Login Form</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={state.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={state.password}
          onChange={handleChange}
          style={styles.input}
        />

        {state.error && <p style={styles.error}>{state.error}</p>}

        <button type="submit" style={styles.button}>
          {state.isSubmitting ? "Logging..." : "Login"}
        </button>
      </form>
    </div>
  );
};

// Styles Object
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f2f2f2",
  },
  form: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  error: {
    color: "red",
  },
};

export default LoginForm;
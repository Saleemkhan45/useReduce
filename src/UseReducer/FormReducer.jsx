import React, { useReducer } from "react";

function formReducer(state, action) {
  switch (action.type) {
    case "update_field":
      return {
        ...state,
        [action.field]: action.value
      };

    case "reset":
      return {
        name: "",
        email: "",
        password: ""
      };

    default:
      return state;
  }
}

export default function FormReducerExample() {
  const initialState = {
    name: "",
    email: "",
    password: ""
  };

  const [form, dispatch] = useReducer(formReducer, initialState);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted:", form);
  }

  return (
    <div>
      <h2>useReducer Form Example</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            dispatch({
              type: "update_field",
              field: "name",
              value: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            dispatch({
              type: "update_field",
              field: "email",
              value: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            dispatch({
              type: "update_field",
              field: "password",
              value: e.target.value
            })
          }
        />

        <button type="submit">Submit</button>

        <button
          type="button"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>

      </form>

    </div>
  );
}

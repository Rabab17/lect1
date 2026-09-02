// import React, { useState } from 'react'

import { useContext } from "react";
import { useForm } from "react-hook-form"
import { UserContext } from "../Context";


// export default function TestLogin() {
//   const  [user,SetUser]=useState({
//         email: "",
//         password:""
//     })
//      const [error, setError] = useState("");
// function ChangeData(e){
//     SetUser({
//         ...user,
//           [e.target.name]: e.target.value,
//     })
// }
//   function login() {
//     if (user.email === "" || user.password === "") {
//       setError("Please enter all fields");
//       return;
//     }

//     if (
//       user.email !== "test@gmail.com" ||
//       user.password !== "1234"
//     ) {
//       setError("Wrong email or password");
//       return;
//     }

//   }
//   return (
//     <>
//     <input placeholder="please enter your email"  type="text" name="email" onChange={ChangeData}/>
// <input placeholder="please enter your password" type="password" name="password" onChange={ChangeData}/>
// <button style={{backgroundColor:"red",color:"white"}} onClick={login}>login</button>
// {error&&<p style={{color:"red"}}>{error}</p>}
//     </>

//   )
// }



//////////////////////////// using useForm

export default function TestLogin() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  function login(data) {
    console.log(data);
  }

//  context
  const user = useContext(UserContext);


  return (
    <>
       <h1>Hello {user.name}</h1>;
      <form onSubmit={handleSubmit(login)}>
        <input
          placeholder="please enter your email"
          type="text"
          {...register("email", {
            required: "Please enter your email",
            minLength: {
              value: 4,
              message: "Please enter at least 4 characters",
            },
          })}
        />

        {errors.email && (
          <p style={{ color: "red" }}>
            {errors.email.message}
          </p>
        )}

        <input
          placeholder="please enter your password"
          type="password"
          {...register("password", {
            required: "Please enter your password",
          })}
        />

        {errors.password && (
          <p style={{ color: "red" }}>
            {errors.password.message}
          </p>
        )}

        <button type="submit">Login</button>
      </form>
    </>
  );
}
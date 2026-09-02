// import { useState } from "react";
// import Navbar from "./Navbar";
// import { useForm } from "react-hook-form";

// export default function Login() {
//   const [user, setUser] = useState({
//     email: "",
//     password: "",
//   });

//   const [showNavbar, setShowNavbar] = useState(false);

//   const [error, setError] = useState("");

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

//   function handleChange(e) {
//     setUser({
//       ...user,
//       [e.target.name]: e.target.value,
//     });
//   }
//   ///////////////// 
// const {formState: { errors }, register,
//     handleSubmit} =useForm()
//     console.log(register())

//   return (

//     <>
    

//       <button onClick={login}>Login</button>

//       {error && <p style={{color:"red"}}>{error}</p>}

//       {showNavbar && <Navbar name={user.email} />}
//     </>
//   );
// }
import { useState } from "react";
import Navbar from "./Navbar";
import { useForm } from "react-hook-form";

export default function Login() {
  const [showNavbar, setShowNavbar] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function login(data) {
    console.log(data);
    setShowNavbar(true);
  }

  return (
    <>
      <form onSubmit={handleSubmit(login)}>
        
        {/* Email */}
        <input
          type="text"
          placeholder="Please enter your email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email",
            },
          })}
        />

        {errors.email && (
          <p style={{ color: "red" }}>
            {errors.email.message}
          </p>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Please enter your password"
         {...register("password",{
            required: "Password is required",
            minLength:{
               value: 4,
              message: "Password must be at least 4 characters",
            },
         })}
        />

        {errors.password && (
          <p style={{ color: "red" }}>
            {errors.password.message}
          </p>
        )}

        <button type="submit">Login</button>
      </form>

      {showNavbar && <Navbar name="User" />}
    </>
  );
}
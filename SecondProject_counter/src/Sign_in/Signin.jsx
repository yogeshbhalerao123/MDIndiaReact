// import { useState } from "react";

// export function Signin() {
//   let [user,setUser]=useState({'login':'','password':''});
// //   function loginhandle(e){
// //     setUser({...user,login:e.target.value})
// //     console.log(user)
// //   }
// //   function passhandle(e){
// //     setUser({...user,'password':e.target.value})
// //     console.log(user)
// //   }
// function handleform(e){
//     setUser({...user,[e.target.name]:e.target.value})
// }
//  function handlelogin()
//  {
//      if (user.login && user.password) {
//       setUser(true);
//     } else {
//       alert("Please enter login and password");
//     }
  
//  }
//  function doSignin()
//  {
//       alert('welcome'+user.login)      
//  }
//     return (
        
      
       
//     <div className="container mt-5">
//         <div>
//             {JSON.stringify(user)}
//         </div>
//       <div className="card p-4 w-50 mx-auto">
//         <h2 className="text-center mb-4">Sign In</h2>

//         <div className="mb-3">
//           <label className="form-label">Login</label>
//           <input type="text" className="form-control" name="login" onChange={handleform} />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Password</label>
//           <input type="password" className="form-control"  name="password" onChange={handleform} />
//         </div>

//         <button className="btn btn-primary w-100" onClick={doSignin}>
//           Login
//         </button>
//          <h3 className="text-center text-success">
//             Welcome, {user.login} 
//           </h3>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";

export function Signin() {
  const [user, setUser] = useState({
    login: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleform(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  }

  function doSignin() {
    if (
      user.login === "yogesh" &&
      user.password === "123"
    ) {
      // sessionStorage.setItem('token','MDIndia123')
      const token =sessionStorage.getItem('token')
      setIsLoggedIn(true);
      setMessage(`Welcome ${user.login}`);
    } else {
      setIsLoggedIn(false);
      setMessage("Invalid Login or Password");
    }
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 w-50 mx-auto shadow">
        <h2 className="text-center mb-4">Sign In</h2>

        {!isLoggedIn ? (
          <>
            <div className="mb-3">
              <label className="form-label">
                Login
              </label>
              <input
                type="text"
                className="form-control"
                name="login"
                value={user.login}
                onChange={handleform}
                placeholder="Enter Login"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={user.password}
                onChange={handleform}
                placeholder="Enter Password"
              />
            </div>

            <button
              className="btn btn-primary w-100"
              onClick={doSignin}
            >
              Login
            </button>

            {message && (
              <div className="alert alert-danger mt-3">
                {message}
              </div>
            )}
          </>
        ) : (
          <div className="alert alert-success text-center">
            <h3>{message}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
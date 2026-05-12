// import { number } from 'framer-motion';
// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// function Signup() {
//     const [data, setData] = useState({
//         name: "",
//         email: "",
//         number: "",
//         password: ""
//     })

//     const handleChange = (e) => {
//         setData({ ...data, [e.target.name]: e.target.value })
//     }

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (!data.email || !data.password) {
//             alert("Please fill out all fields");
//             return;
//         }

//            setData({
//             email: "",
//             password: ""
//         })


       
//         alert("Login successful");
//     }
//     return (

//         <div className="bg-green-300 px-4 flex items-center justify-center min-h-screen">
//             <div className="w-full max-w-xl p-8 bg-white rounded-2xl mt-25 mb-10">
//                 <h2 className="font-bold text-center text-3xl text-green-400 mb-2">Sign Up</h2>
               
//                 <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
//                     <input type="text" value={data.name} placeholder="Full Name" name="name" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
//                     <input type="email" value={data.email} placeholder="Email Address" name="email" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
//                     <input type="text" value={data.number} placeholder="Phone Number" name="number" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
//                     <input type="password" value={data.password} placeholder="Password" name="password" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />

//                     <input type="password" value={data.confirmPassword} placeholder="Confirm Password" name="confirmPassword" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />




//                     <button type="submit" className="bg-green-500    w-full py-3 rounded-lg text-white font-bold hover:bg-blue-500 transition duration-500 ease-in-out">Sign Up</button>

//                      <p className='text-center p-2'>Already have an account?
//                         <Link to="/login" className="text-green-500 hover:underline">Login</Link>
//                     </p>
//                 </form>


//             </div>
//         </div>

//     )
// }

// export default Signup


import { useState } from 'react';
import { Link } from 'react-router-dom';

function Signup() {
    const [data, setData] = useState({
        name: "",
        email: "",
        number: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.name || !data.email || !data.number || !data.password || !data.confirmPassword) {
            alert("Please fill out all fields");
            return;
        }

        if (data.password !== data.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        alert("Signup successful");

        setData({
            name: "",
            email: "",
            number: "",
            password: "",
            confirmPassword: ""
        });
    };

    return (
        <div className="bg-green-300 px-4 flex items-center justify-center min-h-screen">
            <div className="w-full max-w-xl p-8 bg-white rounded-2xl mt-25 mb-10">
                <h2 className="font-bold text-center text-3xl text-green-400 mb-2">Sign Up</h2>

                <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={data.name}
                        placeholder="Full Name"
                        name="name"
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-green-400"
                    />

                    <input
                        type="email"
                        value={data.email}
                        placeholder="Email Address"
                        name="email"
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-green-400"
                    />

                    <input
                        type="text"
                        value={data.number}
                        placeholder="Phone Number"
                        name="number"
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-green-400"
                    />

                    <input
                        type="password"
                        value={data.password}
                        placeholder="Password"
                        name="password"
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-green-400"
                    />

                    <input
                        type="password"
                        value={data.confirmPassword}
                        placeholder="Confirm Password"
                        name="confirmPassword"
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-green-400"
                    />

                    <button
                        type="submit"
                        className="bg-green-500 w-full py-3 rounded-lg text-white font-bold hover:bg-blue-500 transition duration-500 ease-in-out"
                    >
                        Sign Up
                    </button>

                    <p className="text-center p-2">
                        Already have an account?
                        <Link to="/login" className="text-green-500 hover:underline">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Signup;

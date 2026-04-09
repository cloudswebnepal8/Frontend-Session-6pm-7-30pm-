import { useState } from 'react';
function Contact() {
    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        message: ""
    })

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.name || !data.email || !data.phone || !data.address || !data.message) {
            alert("Please fill out all fields");
            return;
        }
        if (!/^[0-9]{10}$/.test(data.phone)) {
            alert("Please enter a valid 10-digit phone number");
            return;
        }

        const params = new URLSearchParams(data).toString();
        window.history.pushState({},"","?" + params);
        setData({
            name: "",
            email: "",
            phone: "",
            address: "",
            message: ""
        })
        alert("Message sent successfully!");
    }
    return (

        <div className="bg-green-300 px-4 flex items-center justify-center min-h-screen">
            <div className="w-full max-w-xl p-8 bg-white rounded-2xl mt-25 mb-10">
                <h2 className="font-bold text-center text-3xl text-green-400 mb-2">Contact us</h2>
                <p className="text-sm text-center text-gray-600">Please fill out the form below and we will get back to you as soon as possible.</p>
                <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
                    <input type="text" value={data.name} placeholder="Full Name" name="name" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
                    <input type="email" value={data.email} placeholder="Email Address" name="email" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
                    <input type="number" value={data.phone} placeholder="Phone Number" name="phone" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
                    <input type="text" value={data.address} placeholder="Address" name="address" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400" />
                    <textarea value={data.message} placeholder="Your Message" name="message" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border  border-gray-300 text-gray-700 hover:border-green-400"></textarea>

                    <button type="submit" className="bg-green-500    w-full py-3 rounded-lg text-white font-bold hover:bg-blue-500 transition duration-500 ease-in-out">Send Message</button>
                </form>


            </div>
        </div>

    )
}

export default Contact
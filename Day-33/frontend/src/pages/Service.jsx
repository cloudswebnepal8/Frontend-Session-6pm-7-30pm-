
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import plants from './../constants/Services';
function Service({ addToCart }) {
  const handleAddToCart = (plant) => {
    addToCart(plant);
    toast.success(`${plant.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }
  return (
    <div className='p-6 max-w-6xl mx-auto'>
      <h2 className='text-3xl font-bold mt-20 mb-5 text-green-600 text-center'>Our Services</h2>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
        {
          plants.map((plant) => (
            <div className='flex flex-col p-3 items-center' key={plant.id}>
              <img src={plant.img} alt={plant.name} className='w-full h-50 rounded-xl mb-4 object-cover' />
              <h3 className='text-xl font-bold mb-2'>{plant.name}</h3>
              <p className='text-lg font-semibold'>Price: RS.{plant.price}</p>
              <button onClick={() => handleAddToCart(plant)} className='bg-green-500 p-3 mt-4 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition duration-700'>Add to Cart</button>
            </div>
          ))
        }
      </div>
      <ToastContainer />

    </div>
  )
}

export default Service
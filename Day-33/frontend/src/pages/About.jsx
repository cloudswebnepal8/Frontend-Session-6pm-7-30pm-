export default function About() {
  return (
    <div className="bg-gradient-to-br from-green-200 via-green-100 to-green-300 px-10 py-16">
      
      <div className="mt-10 max-w-4xl rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 mx-auto bg-white/80 backdrop-blur-sm animate-fadeIn">

        <h2 className="text-3xl font-bold mb-6 text-green-600 text-center transition duration-300 hover:scale-105">
          About GreenLand Nepal
        </h2>

        <p className="text-gray-700 mb-4 leading-relaxed text-justify transition duration-300 hover:text-gray-900">
          <b>GreenLand Nepal</b> is dedicated to bringing nature closer to your everyday life.
          We provide high-quality plants and greenery solutions that help create
          healthier, fresher, and more beautiful environments.
        </p>

        <p className="text-gray-700 mb-4 leading-relaxed text-justify transition duration-300 hover:text-gray-900">
          Whether you are looking to decorate your home, improve your workspace,
          or start your own gardening journey, <b>GreenLand Nepal</b> offers carefully selected
          plants that are easy to maintain and long-lasting.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <div className="p-6 rounded-xl border-2 border-green-600 shadow-md hover:shadow-xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 bg-green-50">
            <h3 className="text-xl font-semibold text-green-600 mb-2">
              Our Mission
            </h3>
            <p className="text-gray-600 text-justify">
              To promote a greener lifestyle by providing sustainable,
              affordable, and healthy plants for everyone.
            </p>
          </div>

          <div className="p-6 rounded-xl border-2 border-green-600 shadow-md hover:shadow-xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 bg-green-50">
            <h3 className="text-xl font-semibold text-green-600 mb-2">
              Why Choose Us
            </h3>
            <p className="text-gray-600 text-justify">
              We focus on quality, care, and customer satisfaction, ensuring
              every plant is nurtured before reaching your home.
            </p>
          </div>

        </div>

        <div className="mt-10 transition-all duration-500 hover:scale-[1.02]">
          <h3 className="text-xl font-semibold text-green-600 mb-3">
            Our Values
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li className="hover:translate-x-2 transition-transform duration-300">
              Sustainability and eco-friendly practices
            </li>
            <li className="hover:translate-x-2 transition-transform duration-300">
              Customer-first approach
            </li>
            <li className="hover:translate-x-2 transition-transform duration-300">
              Quality and plant health
            </li>
            <li className="hover:translate-x-2 transition-transform duration-300">
              Love for nature and greenery
            </li>
          </ul>
        </div>

      </div>

      

    </div>
  );
}
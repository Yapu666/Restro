import React from 'react';

function Chef() {
  return (
    <section id="chef" className="flex flex-col items-center justify-center bg-gray-100 mt-10 pb-16">
      <h2 className="text-4xl my-5 font-bold text-center">Our Chefs</h2>
      <p className="text-lg text-gray-600 mt-4 text-center">Meet our expert chefs who craft delicious meals.</p>

      {/* Chef Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-10 px-6">
        {/* Chef 1 */}
        <div className="flex flex-col items-center bg-white shadow-lg p-8 rounded-lg">
          <img 
            src="https://www.pngall.com/wp-content/uploads/12/Chef-PNG-Image.png" 
            alt="Chef John Doe" 
            className="w-56 h-56 rounded-full object-cover border-4 border-gray-400"
          />
          <h3 className="text-2xl font-semibold mt-6">John Doe</h3>
          <p className="text-gray-600 text-lg">Head Chef</p>
        </div>

        {/* Chef 2 */}
        <div className="flex flex-col items-center bg-white shadow-lg p-8 rounded-lg">
          <img 
            src="https://pngimg.com/d/chef_PNG27.png" 
            alt="Chef Emily Smith" 
            className="w-56 h-56 rounded-full object-cover border-4 border-gray-400"
          />
          <h3 className="text-2xl font-semibold mt-6">Emily Smith</h3>
          <p className="text-gray-600 text-lg">Pastry Chef</p>
        </div>

        {/* Chef 3 */}
        <div className="flex flex-col items-center bg-white shadow-lg p-8 rounded-lg">
          <img 
            src="https://static.vecteezy.com/system/resources/thumbnails/044/813/614/small/chef-crossed-arms-isolated-on-transparent-background-png.png" 
            alt="Chef Alex Brown" 
            className="w-56 h-56 rounded-full object-cover border-4 border-gray-400"
          />
          <h3 className="text-2xl font-semibold mt-6">Alex Brown</h3>
          <p className="text-gray-600 text-lg">Sous Chef</p>
        </div>
      </div>
    </section>
  );
}

export default Chef;

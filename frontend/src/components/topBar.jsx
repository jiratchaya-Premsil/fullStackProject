import React from 'react';


const Topbar = () => {
  return (
    <div className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 left-0">
      {/* Logo */}
      <h1 className="text-xl font-bold">FoodBoard 🍔</h1>

      {/* Navigation */}
      <div className="hidden md:flex gap-6 font-medium">
        <a href="#" className="hover:text-blue-500">Home</a>
        <a href="#" className="hover:text-blue-500">Recipes</a>
        <a href="#" className="hover:text-blue-500">About</a>
      </div>

      {/* Right Side */}
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
        Login
      </button>
    </div>
  );
};

export default Topbar;
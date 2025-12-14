const Navbar = () => {
  return (
    <nav className="bg-black border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
      
        <div className="text-xl font-bold text-white">
          STRING AI
        </div>


        <ul className="hidden md:flex gap-8 text-slate-300 font-medium">
          <li className="hover:text-sky-50 cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-sky-50 cursor-pointer transition">
            Products
          </li>
          <li className="hover:text-sky-50 cursor-pointer transition">
            Categories
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

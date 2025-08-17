import React from "react";

function Navbar({data}) {
  return (
    <div className="w-full px-4 py-3 flex justify-between items-center">
      <h1 className=" ml-10 text-2xl">Orange</h1>
      <div className="bg-orange-400 px-4 py-2 rounded-xl flex gap-1 mr-10">
        <h1 className="text-md">Favourites</h1>
        <h1 className="text-xl">
          <sup>{data.filter(item=>item.fav).length}</sup>
        </h1>
      </div>
    </div>
  );
}

export default Navbar;

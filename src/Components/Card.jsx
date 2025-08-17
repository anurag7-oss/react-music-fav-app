import React from "react";

function Card({ data, handleClick,index,key }) {
  const { img, SongName, artistName, fav } = data;

  return (
    <div className="w-60 bg-zinc-100 p-5 rounded-md capitalize flex gap-2  relative ">
      <div className="w-20 h-20 bg-orange-400 rounded-md ">
        <img className="w-full h-full object-cover" src={img} alt="img" />
      </div>
      <div>
        <h3 className="font-semibold text-md  whitespace-nowrap ">
          {SongName}
        </h3>
        <h3 className="text-sm">{artistName}</h3>
      </div>
      <button onClick={()=>handleClick(index)} className={`px-3 py-1 rounded-full capitalize absolute ${fav ? "bg-indigo-500" : "bg-orange-400"} top-[90%] left-[27%] text-white text-xs`}>
       {fav ? 'Added':"Add to fav"}
      </button>
    </div>
  );
}

export default Card;

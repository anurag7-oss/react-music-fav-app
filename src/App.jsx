import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Card from "./Components/Card";

function App() {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1754851335870-1c92f9b91022?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8",
      SongName: "Mahiya Ve",
      artistName: "Arijit singh",
      fav: false,
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1752840940107-0c2e95df45d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",
      SongName: "4 bottle votka",
      artistName: "Honey singh",
      fav: false,
    },
    {
      img: "https://images.unsplash.com/photo-1754966447282-b56909233452?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8",
      SongName: "Birds of feather",
      artistName: "Billi",
      fav: false,
    },
    {
      img: "https://images.unsplash.com/photo-1755148500082-8f39dea5dc0a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D",
      SongName: "on my way",
      artistName: "Alan",
      fav: true,
    },
  ];
  const handleClick=(index)=>{
    Setsong((prev=>{
      return prev.map((item,itemIndex)=>{
        if(itemIndex === index ) return{...item,fav:!item.fav}
        return item;    
      })
    }))
  }

  const [songData, Setsong] = useState(data);
  return (
    <div className="w-full min-h-screen bg-zinc-300  ">
      <Navbar data={songData} />
      <div className="px-13 flex gap-10 flex-wrap mt-15">
        {songData.map((obj,index) => (
          <Card  data={obj} handleClick={handleClick} index={index} key={index} />
        ))}
      </div>
    </div>
  );
}

export default App;

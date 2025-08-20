import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../Redux/DairySlice";
const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams("");
  const pasteId = searchParams.get("pasteId");

const dispatch=useDispatch()

  function createPaste(){
const paste ={
  title:title,
  content:value,
  _id:pasteId||Date.now().toString(36),
  createdAt:new Date().toString(),

}

if(pasteId){
//updte
dispatch(updateToPastes(paste))

}
else {
//create
dispatch(addToPastes(paste))
}

//after creation and updation 

setTitle("")
setValue("")
searchParams("")
  }
  return (
    <div>
      <div className="flex flex-row gap-7">
        <input
          className=" w-[62.3%] pl-4 p-1 rounded-2xl mt-2 bg-black"
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button 
        onClick={createPaste}
        className="p-4 rounded-2xl mt-2">
        
          {pasteId ? "Update My Paste " : "Create My paste"}
        </button>
      </div>
      <div className="mt-4">
        <textarea
        className="bg-black rounded-2xl mt-4 min-w-[500px] p-4"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={20}
          placeholder="enter content here "
        />
      </div>
    </div>
  );
};

export default Home;

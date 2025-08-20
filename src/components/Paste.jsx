import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../Redux/DairySlice";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerms, setSearchTerms] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate(); // ✅ hook for navigation

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerms.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content);
    toast.success("Content copied successfully!");
  }

  function handleView(pasteId) {
    navigate(`/pastes/${pasteId}`); //  navigate to details page
  }
  function handleEdit(pasteId) {
    navigate(`/pastes/edit?pasteId=${pasteId}`); // ✅ no extra curly brace
  }

  return (
    <>
      <input
        className="min-w-[600px] pl-4 p-1 rounded-2xl mt-5 bg-black text-white"
        type="search"
        placeholder="search pastes"
        value={searchTerms}
        onChange={(e) => setSearchTerms(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-5">
        {filterData.length > 0 &&
          filterData.map((paste, index) => (
            <div
              key={index}
              className="border p-2 rounded-lg bg-gray-900 text-white"
            >
              <div className="font-bold">{paste.title}</div>
              <div>{paste.content}</div>

              {/* buttons */}
              <div className="flex flex-row gap-2 mt-2">
                <button onClick={() => handleEdit(paste._id)}>Edit</button>
                <button onClick={() => handleDelete(paste._id)}>Delete</button>

                <button onClick={() => handleView(paste._id)}>View</button>

                <button onClick={() => handleCopy(paste.content)}>Copy</button>
                <button>Share</button>
              </div>

              <div className="text-sm text-gray-400 mt-2">
                {paste.createdAt}
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default Paste;

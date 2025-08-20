import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ViewPaste = () => {
  const { id } = useParams();
  const allpastes = useSelector((state) => state.paste.pastes);

  // find the paste by id
  const paste = allpastes.find((item) => item._id === id);

  // local states for editing
  const [title, setTitle] = useState(paste?.title || "");
  const [value, setValue] = useState(paste?.content || "");

  if (!paste) {
    return <div className="text-red-500">Paste not found</div>;
  }

  return (
    <div>
      <div className="flex flex-row gap-7">
        <input
          className="w-[62.3%] pl-4 p-1 rounded-2xl mt-2 bg-black text-white"
          type="text"
          placeholder="enter title here"
          value={title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mt-4">
        <textarea
          className="bg-black text-white rounded-2xl mt-4 min-w-[500px] p-4"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={20}
          disabled
          placeholder="enter content here "
        />
      </div>
    </div>
  );
};

export default ViewPaste;

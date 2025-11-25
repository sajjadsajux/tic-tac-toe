import { useState } from "react";

function Square() {
  const [value, setValue] = useState(null);
  function handleClick() {
    console.log("Hello");
    setValue("X");
  }
  return (
    <button className="h-24 w-24  border border-black text-3xl text-center" onClick={handleClick}>
      {value}
    </button>
  );
}

export default function Board() {
  return (
    <div>
      <div className="flex">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="flex">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="flex">
        <Square />
        <Square />
        <Square />
      </div>
    </div>
  );
}

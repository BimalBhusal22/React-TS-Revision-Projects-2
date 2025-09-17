import React, { useState } from "react";

const App = () => {
  const [time,setTime] = useState<string>("");

  setTimeout(()=>
     setTime( new Date().toLocaleTimeString()),1000
  )
  return (
      <>
        <h1 className="text-center text-4xl my-4">Nepal Clock</h1>
        <h4 className="text-center my-4">This is the clock that shows the time in Nepal at all times</h4>
        <p className="text-center my-4">Current Time: {time}</p>
      </>
  );
};

export default App;

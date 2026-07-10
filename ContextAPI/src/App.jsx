import React from "react";
import Counter from "./components/Counter";

const App = () => {
  return (
    <div className="flex flex-col items-center gap-5 justify-center min-h-screen">
      <div className="text-3xl font-bold mb-20">Count is 0</div>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </div>
  );
};

export default App;

import { useState } from "react";
import Display from "./Display";
import AllKeys from "./AllKeys";
import { Card } from "./ui/card";
import { evaluate } from "mathjs";

const Container = () => {
  const [displayString, setDisplayString] = useState<string>("");

  const handleKeyPress = (k: string) => {
    setDisplayString((old) => old + k);
  };

  const handleEqualsPress = (k: string) => {
    setDisplayString((old) => evaluate(old));
  };

  const handleClearPress = (k: string) => {
    setDisplayString("");
  };
  return (
    <div className="flex justify-center">
      <Card className="w-[343px] p-8 bg-black text-white my-8">
        <Display displayString={displayString} />
        <AllKeys
          handleKeyPress={handleKeyPress}
          handleEqualsPress={handleEqualsPress}
          handleClearPress={handleClearPress}
        />
      </Card>
    </div>
  );
};

export default Container;

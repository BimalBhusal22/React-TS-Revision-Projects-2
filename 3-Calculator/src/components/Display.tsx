import React from 'react';
import { Input } from "./ui/input";

interface DisplayProps {
  displayString: string,
}

const Display:React.FC<DisplayProps> = ({displayString}) => {
  return (
    <div>
      <Input className='py-8 !text-4xl text-right ' type='text' value={displayString} readOnly/>
    </div>
  )
}

export default Display;

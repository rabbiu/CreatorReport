import { useState } from 'react';
import MPINInput from '../MPINInput';

export default function MPINInputExample() {
  const [mpin, setMpin] = useState('');

  return (
    <div className="p-8 space-y-4">
      <MPINInput 
        value={mpin} 
        onChange={setMpin}
        onComplete={(value) => console.log('MPIN Complete:', value)}
      />
      <p className="text-center text-sm text-muted-foreground">
        Current: {mpin || 'Empty'}
      </p>
    </div>
  );
}

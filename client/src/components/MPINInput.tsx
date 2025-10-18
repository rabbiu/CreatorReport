import { useRef, useState, KeyboardEvent } from 'react';
import { Input } from './ui/input';

interface MPINInputProps {
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
}

export default function MPINInput({ value, onChange, onComplete }: MPINInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [digits, setDigits] = useState<string[]>(value.split('').concat(Array(6 - value.length).fill('')));

  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;
    
    const newDigits = [...digits];
    newDigits[index] = digit.slice(-1);
    setDigits(newDigits);
    
    const newValue = newDigits.join('');
    onChange(newValue);
    
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    if (newValue.length === 6 && onComplete) {
      onComplete(newValue);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex gap-2 justify-center" data-testid="mpin-input">
      {digits.map((digit, index) => (
        <Input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          data-testid={`mpin-digit-${index}`}
          className="w-12 h-12 text-center text-2xl font-mono"
        />
      ))}
    </div>
  );
}

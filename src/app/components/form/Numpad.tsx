'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { BsBackspace } from 'react-icons/bs';

type NumpadProps = {
  value: string;
  onValueChange: (value: string) => void;
  keyEvent: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  inputId: string;
};

const Numpad = ({ value, onValueChange, keyEvent, inputId, className = '' }: NumpadProps) => {
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const numpadIcons = useMemo(() => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'Backspace'], []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      if (numpadIcons.includes(key) && focusedField === inputId) {
        setActiveButton(key);
        keyEvent(event as unknown as React.KeyboardEvent<HTMLInputElement>);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (focusedField === inputId) {
        setActiveButton(null);
        keyEvent(event as unknown as React.KeyboardEvent<HTMLInputElement>);
      }
    };

    const handleFocus = (event: FocusEvent) => {
      setFocusedField((event.target as HTMLInputElement).id);
    };

    const handleBlur = () => {
      setFocusedField(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('focus', handleFocus, true);
    window.addEventListener('blur', handleBlur, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('focus', handleFocus, true);
      window.removeEventListener('blur', handleBlur, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numpadIcons, keyEvent]);

  const handleButtonClick = (buttonValue: string) => {
    if (buttonValue === 'Backspace') {
      if (value) {
        onValueChange(value.slice(0, -1));
      }
    } else {
      onValueChange(value + buttonValue);
    }
  };

  return (
    <div className={`numpad grid grid-cols-3 gap-3 ${className}`}>
      {numpadIcons.map((icon, index) => (
        <button
          type="button"
          key={index}
          onClick={() => handleButtonClick(icon)}
          className={`padding-0 :focus:not(:focus-visible) relative rounded-lg border-none bg-transparent outline-offset-4 transition-all duration-75 hover:brightness-90 hover:filter active:translate-y-1 ${activeButton == icon ? 'translate-y-1' : ''}`}
        >
          <span
            className={`absolute left-0 top-0 h-full w-full translate-y-0.5 transform rounded-lg drop-shadow-lg transition-transform will-change-transform hover:translate-y-1 active:translate-y-1 active:transform ${activeButton == icon ? 'translate-y-1 transform' : ''}`}
          ></span>
          <span className="absolute left-0 top-0 h-full w-full rounded-lg bg-[#757575] bg-opacity-30"></span>
          <span
            className={`relative block -translate-y-1 rounded-lg bg-[#F8F8F8] px-10 py-3 text-xl text-black transition-transform will-change-transform hover:-translate-y-1.5 active:-translate-y-0.5 active:transform ${activeButton == icon ? '-translate-y-0.5 transform' : ''}`}
          >
            {icon === 'Backspace' ? (
              <span>
                <BsBackspace className="mx-auto h-7" size={20} />
              </span>
            ) : (
              <span>{icon}</span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
};

export default Numpad;

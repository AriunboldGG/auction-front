import React, { useState } from 'react';
i

export function usePasswordValidator() {
  const [isValidNumber, setValidNumber] = useState(false);
  const [isValidLength, setValidLength] = useState(false);
  const [isOneLower, setOneLower] = useState(false);
  const [isOneUpper, setOneUpper] = useState(false);
  const [isOneChar, setOneChar] = useState(false);

  const passValidations = [
    { label: t`Be between 8 and 64 characters `, isValid: isValidLength },
    { label: t`A uppercase character`, isValid: isOneUpper },
    { label: t`A lowercase character`, isValid: isOneLower },
    { label: t`A number`, isValid: isValidNumber },
    { label: t`A special character`, isValid: isOneChar },
  ];

  const onPasswordInputChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const pwd = e.target.value;
    setValidLength(new RegExp('.{8,64}').test(pwd));
    setOneUpper(new RegExp('(?=.*[A-Z])').test(pwd));
    setOneLower(new RegExp('(?=.*[a-z])').test(pwd));
    setValidNumber(new RegExp('(?=.*?[0-9])').test(pwd));
    setOneChar(RegExp('(?=.*\\W)').test(pwd));
  };

  return {
    isValidNumber,
    isValidLength,
    isOneLower,
    isOneUpper,
    isOneChar,
    passValidations,
    onPasswordInputChange,
  };
}

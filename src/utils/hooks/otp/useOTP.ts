'use client';
import React, { ChangeEvent, createRef, useState } from 'react';
import { InputRef } from 'antd';

import { useInterval } from '@/utils/hooks';

interface OTPHook {
  otpWaitTimeInSeconds: number;
  otpInputLength: number;
  otpString: string;
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  seconds: number;
  disableOtpButton: boolean;
  setDisableOtpButton: React.Dispatch<React.SetStateAction<boolean>>;
  setStartInterval: React.Dispatch<React.SetStateAction<boolean>>;
  otpRefs: React.RefObject<InputRef>[];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
  handlePaste: (e: React.ClipboardEvent) => void;
}

const delayMs = 1000;
const otpWaitTimeInSeconds = 120;
const otpInputLength = 6;

export const useOTP = (): OTPHook => {
  const [otpString, setOtpString] = useState('');
  const [otp, setOtp] = useState(new Array(otpInputLength).fill(''));
  const [seconds, setSeconds] = useState(otpWaitTimeInSeconds);
  const [disableOtpButton, setDisableOtpButton] = useState(false);
  const [startInterval, setStartInterval] = useState(false);
  const otpRefs = new Array(otpInputLength).fill(null).map(() => createRef<InputRef>());

  useInterval(
    () => {
      setSeconds((prevSeconds) => {
        if (prevSeconds === 0) {
          setDisableOtpButton(false);
          setStartInterval(false);
          return otpWaitTimeInSeconds;
        }
        return prevSeconds - 1;
      });
    },
    delayMs,
    startInterval,
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (!value.match(/^\d*$/)) {
      return;
    }

    if (index >= 0 && index < otpInputLength) {
      setOtp((prevOtp) => {
        const newOtp = [...prevOtp];
        newOtp[index] = value;

        setOtpString(newOtp.join(''));
        return newOtp;
      });
    }

    if (value && index < otpInputLength && otpRefs[index + 1]) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pastedData = e.clipboardData.getData('text');
    const parsedDigits = pastedData.replace(/\D/g, '').split('').slice(0, otpInputLength);

    setOtp((prevOtp) => {
      const newOtp = [...prevOtp];
      parsedDigits.forEach((digit: string, index: number) => {
        if (index < otpInputLength) {
          newOtp[index] = digit;
        }
      });

      setOtpString(newOtp.join(''));
      return newOtp;
    });
  };

  return {
    otpWaitTimeInSeconds,
    otpInputLength,
    otp,
    setOtp,
    otpString,
    seconds,
    disableOtpButton,
    setDisableOtpButton,
    setStartInterval,
    otpRefs,
    handleChange,
    handleKeyDown,
    handlePaste,
  };
};

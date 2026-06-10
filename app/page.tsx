"use client";
import React, { useState } from "react";

const PasswordGenerator = () => {
  const [uppercase, setUppercase] = useState(false);
  const [lowercase, setLowercase] = useState(false);
  const [number, setNumber] = useState(false);
  const [specialCharacter, setSpecialCharacter] = useState(false);
  const [length, setLength] = useState(4);
  const [finalPassword, setFinalPassword] = useState("");

  const SC = "!@#$%^&*()_+/|?";
  const UC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LC = "abcdefghijklmnopqrstuvwxyz";
  const NC = "0123456789";

  const GeneratePassword = () => {
    let finalPassword = "";
    let setChar = "";
    if (uppercase || lowercase || number || specialCharacter) {
      if (uppercase) setChar += UC;
      if (lowercase) setChar += LC;
      if (number) setChar += NC;
      if (specialCharacter) setChar += SC;

      for (let i = 0; i < length; i++) {
        // charAt random character generate krny ke liye use hota h hmre ps setChar mei SC, UC, LC, NC store hn
        // jb hm setChar.charAt(Math.floor(Math.random() * setChar.length)) use kren gy to ye random character generate kare ga
        // is liye hm setChar.charAt(Math.floor(Math.random() * setChar.length)) use kren gy
        // Math.random se koi b random number generate hota h os random number ko hm setChar.length se multiply kr den gy to ye hume setChar ke length ke andar koi b random number dega
        // Math.floor se hm us random number ko round down kr den gy ta ky value points mei na aye
        finalPassword += setChar.charAt(
          Math.floor(Math.random() * setChar.length),
        );
        setFinalPassword(finalPassword);
      }
    } else {
      alert("Please select at least one character type.");
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto mt-12 p-8 rounded-xl bg-gray-50 shadow-lg font-sans">
        <h1 className="text-center text-gray-800 mb-6 text-2xl font-bold">
          Random Password Generator
        </h1>

        <div className="flex gap-2 mb-5">
          <input
            type="text"
            readOnly
            value={finalPassword}
            className="flex-1 p-3 text-base rounded-md border border-gray-300 bg-white text-black"
          />
          <button
            onClick={() => {
              navigator.clipboard.writeText(finalPassword);
              alert("Password copied to clipboard!");
            }}
            className="px-5 py-3 text-sm rounded-md border-none bg-green-500 text-white cursor-pointer transition-colors duration-300 hover:bg-green-600"
          >
            copy
          </button>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <label htmlFor="length" className="text-base font-bold text-gray-600">
            Password Length
          </label>
          <input
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            type="number"
            id="length"
            min="4"
            max="20"
            className="p-2 text-black text-sm rounded border border-gray-300 w-20"
          />
        </div>

        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="uppercase" className="text-base text-gray-600 flex-1">
            Including Uppercase
          </label>
          <input
            type="checkbox"
            id="uppercase"
            checked={uppercase}
            onChange={() => setUppercase(!uppercase)}
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="lowercase" className="text-base text-gray-600 flex-1">
            Including Lowercase
          </label>
          <input
            type="checkbox"
            id="lowercase"
            checked={lowercase}
            onChange={() => setLowercase(!lowercase)}
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="numbers" className="text-base text-gray-600 flex-1">
            Including Numbers
          </label>
          <input
            type="checkbox"
            id="numbers"
            checked={number}
            onChange={() => setNumber(!number)}
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        <div className="mb-6 flex items-center gap-2">
          <label htmlFor="special" className="text-base text-gray-600 flex-1">
            Including Special Characters
          </label>
          <input
            type="checkbox"
            id="special"
            checked={specialCharacter}
            onChange={() => setSpecialCharacter(!specialCharacter)}
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        <button
          onClick={GeneratePassword}
          className="w-full py-3 text-base font-semibold rounded-md border-none bg-blue-500 text-white cursor-pointer transition-colors duration-300 hover:bg-blue-600"
        >
          Generate Password
        </button>
      </div>
    </>
  );
};

export default PasswordGenerator;

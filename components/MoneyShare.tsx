"use client";

import { useState } from "react";

export default function MoneyShare() {
  const [money, setMoney] = useState("");
  const [people, setPeople] = useState("");
  const [moneyShare, setmoneyShare] = useState("0.00");
  const handlerInputPeople = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPeople(e.target.value);
  };

  const handlerClear = () => {
    setMoney("");
    setPeople("");
    setmoneyShare("0.00");
  };

  const handlerCalculate = () => {
    // validate input
    if (money === "" || money <= "0") {
      alert("ตรวจสอบข้อมูลอีกครั้ง จำนวนเงินต้องมากกว่า 0");
      return;
    } else if (people === "" || people <= "0") {
      alert("ตรวจสอบข้อมูลอีกครั้ง จำนวนคนต้องมากกว่า 0");
      return;
    } else {
      const result = parseFloat(money) / parseInt(people);
      setmoneyShare(result.toFixed(2));
    }
  };

  return (
    <div>
      <h3 className="text-lg font-bold mb-4">จำนวนเงิน</h3>
      <input
        type="number"
        id="money"
        min={0}
        required
        className="w-full p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-700"
        placeholder="ป้อนจำนวนเงิน"
        value={money}
        onChange={(e) => setMoney(e.target.value)}
      />
      <h3 className="text-lg font-bold my-4">จำนวนคน</h3>
      <input
        type="number"
        id="people"
        min={1}
        required
        className="w-full p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-700"
        placeholder="ป้อนจำนวนคน"
        value={people}
        onChange={handlerInputPeople}
      />
      <button
        className="bg-blue-700 text-white p-3 rounded-md mt-8 w-full"
        onClick={handlerCalculate}
      >
        คำนวณ
      </button>
      <button
        className="bg-red-700 text-white p-3 rounded-md mt-4 w-full"
        onClick={handlerClear}
      >
        ล้างข้อมูล
      </button>
      <div className="mt-4 text-center">
        <h3 className="text-lg font-bold">
          หารกันคนละ{" "}
          <span className="text-red-700 font-bold text-2xl">{moneyShare}</span>{" "}
          บาท
        </h3>
      </div>
    </div>
  );
}

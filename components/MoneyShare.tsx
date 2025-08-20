"use client";

export default function MoneyShare() {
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
      />
      <h3 className="text-lg font-bold my-4">จำนวนคน</h3>
      <input
        type="number"
        id="people"
        min={1}
        required
        className="w-full p-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-700"
        placeholder="ป้อนจำนวนคน"
      />
      <button className="bg-blue-700 text-white p-3 rounded-md mt-8 w-full">
        คำนวณ
      </button>
      <button className="bg-red-700 text-white p-3 rounded-md mt-4 w-full">
        ล้างข้อมูล
      </button>
      <div className="mt-4 text-center">
        <h3 className="text-lg font-bold">
          หารกันคนละ{" "}
          <span className="text-red-700 font-bold text-2xl">0.00</span> บาท
        </h3>
      </div>
    </div>
  );
}

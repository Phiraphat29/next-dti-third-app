import Image from "next/image";
import money from "./images/money.png";
import MoneyShare from "@/components/MoneyShare";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <div className="shadow-xl rounded-2xl p-8 w-full max-w-xl">
        <h1 className="text-3xl text-center text-blue-600 font-bold">
          Money Share Calculator
        </h1>
        <h3 className="text-center text-blue-600 font-bold mt-4 ">
          คำนวณเงินที่จะหารกัน
        </h3>
        <Image
          src={money}
          alt="money"
          width={100}
          height={100}
          className="mx-auto mt-4 mb-8"
        />
        <MoneyShare />
      </div>
      <h3 className="text-center text-gray-500 mt-4">
        Developed by <span className="text-blue-600">DTI</span> from SAU
      </h3>
    </div>
  );
}

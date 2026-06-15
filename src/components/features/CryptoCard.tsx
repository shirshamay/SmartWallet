import type { CoinData } from "../../types/type";
import MiniSparkline from "./miniSparkline";

const CryptoCard = ({ coin }: { coin: CoinData }) => {
  const isPositive = coin.price_change_percentage_24h > 0;

  return (
    <div
      key={coin.id}
      className="transition-all duration-300 hover:scale-105 hover:shadow-xl p-4 w-72 rounded-lg shadow-md border border-blue-200 flex items-center justify-between gap-4"
    >
      {/* צד שמאל: כל המידע הטקסטואלי */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-1">
          <img src={coin.image} alt="coin image" className="w-7 h-7" />
          <p className="text-gray-800 text-sm uppercase font-bold">
            {coin.symbol}
          </p>
        </div>

        <p className="text-black text-xl font-semibold">
          ${coin.current_price.toLocaleString()}
        </p>

        <p
          className={`text-sm ${isPositive ? "text-green-700" : "text-red-700"}`}
        >
          {coin.price_change_percentage_24h}%
        </p>
      </div>

      {/* צד ימין: הגרף הקטן */}
      <div className="shrink">
        <MiniSparkline coin={coin} isPositive={isPositive} />
      </div>
    </div>
  );
};

export default CryptoCard;

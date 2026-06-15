import type {
    CoinData
} from "../types/type";
 
   export function getLast24H({ sparkline_in_7d }: CoinData) {
       if (!sparkline_in_7d?.price) {
           return [];
       } 
       let getPrice: number[] = sparkline_in_7d?.price.slice(-24)
       return getPrice;
}
export function generateSvgPoints(prices: number[], width: number, height: number) {
    let minPrice = Math.min(...prices)
    let maxPrice = Math.max(...prices)
    let rangePrices = (maxPrice - minPrice === 0) ? 1 : (maxPrice - minPrice) // if the value didnt change in last24h so i dont want the computer to break it so i devide it by 1 to show straight line
    const points = prices
      .map((price, index) => {
        const x = (index / (prices.length - 1)) * width;
        const y = height - ((price - minPrice) / rangePrices) * height;
        return `${x},${y}`;
      })
      .join(" ");

    return points;
    }
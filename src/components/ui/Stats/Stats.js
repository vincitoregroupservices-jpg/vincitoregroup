import React from "react";
import { NumberTicker } from "../number-ticker";

const Stats = ({ stats }) => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="flex">
              <NumberTicker
                value={stat.value}
                decimalPlaces={stat.decimalPlaces}
                className="text-8xl font-medium tracking-tighter whitespace-pre-wrap text-gold-dark"
              />
              <p className="text-8xl font-bold tracking-tighter whitespace-pre-wrap text-gold-dark">
                {stat.punch}
              </p>
            </div>
            <p
              className="text-base sm:text-lg md:text-xl text-black-2"
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;

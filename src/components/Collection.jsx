import React from "react";
import {
  WiHumidity,
  WiStrongWind,
  WiSunrise,
  WiSunset,
} from "react-icons/wi";

const SkeletonCard = () => (
  <div className="w-full h-full rounded-[24px] border border-slate-100 bg-white p-4 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.35)] animate-pulse">
    <div className="flex h-full flex-col items-center justify-center">
      <div className="h-14 w-14 rounded-full bg-slate-200"></div>

      <div className="mt-4 h-4 w-24 rounded bg-slate-200"></div>

      <div className="mt-3 h-7 w-20 rounded bg-slate-200"></div>
    </div>
  </div>
);

const InfoCard = ({ icon, title, value }) => (
  <div className="group w-full h-full rounded-[24px] border border-slate-100 bg-white p-4 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col items-center justify-center text-center">
    {icon}

    <p className="mt-3 text-sm text-slate-500">
      {title}
    </p>

    <h2 className="mt-1 text-xl font-semibold text-slate-800 sm:text-2xl">
      {value}
    </h2>
  </div>
);

const Collection = ({ data }) => {


  console.log(data)
  if (!data || !data.sunrise) {
    return (
      <div className="grid h-full grid-cols-2 grid-rows-2 auto-rows-fr gap-4 sm:gap-5 lg:gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  const sunriseTime = new Date(data.sunrise * 1000).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );

  const sunsetTime = new Date(data.sunset * 1000).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );

  return (
    <div className="grid h-full grid-cols-2 grid-rows-2 auto-rows-fr gap-4 sm:gap-5 lg:gap-6">

      <InfoCard
        icon={<WiHumidity className="text-5xl text-sky-500 sm:text-6xl" />}
        title="Humidity"
        value={`${data.humidity}%`}
      />

      <InfoCard
        icon={<WiStrongWind className="text-5xl text-blue-500 sm:text-6xl" />}
        title="Wind Speed"
        value={`${data.windspeed} km/h`}
      />

      <InfoCard
        icon={<WiSunrise className="text-5xl text-orange-500 sm:text-6xl" />}
        title="Sunrise"
        value={sunriseTime}
      />

      <InfoCard
        icon={<WiSunset className="text-5xl text-amber-500 sm:text-6xl" />}
        title="Sunset"
        value={sunsetTime}
      />

    </div>
  );
};

export default Collection;
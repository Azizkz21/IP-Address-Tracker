import type { Position } from "../types/type";

type Props = {
  inputValue: string;
  position: Position;
  setEndpoint: (value: string) => void;
  setInputValue: (value: string) => void;
};

export default function Header({
  position,
  inputValue,
  setEndpoint,
  setInputValue,
}: Props) {
  return (
    <header className="relative z-10 pb-12 min-h-80">
      <img
        className="absolute top-0 left-0 object-cover w-full h-full"
        src="../../public/images/pattern-bg-desktop.png"
        loading="lazy"
        alt="bg"
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const value = inputValue.trim();
          if (!value) return;
          setEndpoint(value);
        }}
        className="relative z-20 flex flex-col items-center gap-6 px-4 pt-12 mx-auto max-w-7xl"
      >
        <h1 className="text-xl font-bold text-white sm:text-2xl md:text-3xl lg:text-4xl">
          IP Address Tracker
        </h1>
        <label className="flex flex-row w-full max-w-lg" htmlFor="search">
          <input
            className="w-full p-3 rounded-l-lg"
            type="text"
            id="search"
            placeholder="Search for any IPI address "
            autoComplete="off"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="p-3 bg-black rounded-r-lg" type="submit">
            <img
              src="../../public/images/icon-arrow.svg"
              width={14}
              height={14}
              loading="lazy"
              alt="arrow"
            />
          </button>
        </label>
        <ul className="z-20 flex flex-col w-full gap-6 p-4 bg-white rounded-lg lg:w-auto lg:flex-row">
          <li className="lg:after:w-w2 lg:after:bg-gray400 lg:after:translate-y-m50 relative flex flex-col items-center gap-4 pr-4 after:hidden lg:items-start lg:after:absolute lg:after:right-0 lg:after:top-2/4 lg:after:h-14 lg:after:content-['']">
            <p className="text-xs font-medium uppercase text-gray400">
              IP address
            </p>
            <p className="font-bold">{position.query}</p>
          </li>
          <li className="lg:after:w-w2 lg:after:bg-gray400 lg:after:translate-y-m50 relative flex flex-col items-center gap-4 pr-4 after:hidden lg:items-start lg:after:absolute lg:after:right-0 lg:after:top-2/4 lg:after:h-14 lg:after:content-['']">
            <p className="text-xs font-medium uppercase text-gray400">
              location
            </p>
            <p className="font-bold">{position.city}</p>
          </li>
          <li className="lg:after:w-w2 lg:after:bg-gray400 lg:after:translate-y-m50 relative flex flex-col items-center gap-4 pr-4 after:hidden lg:items-start lg:after:absolute lg:after:right-0 lg:after:top-2/4 lg:after:h-14 lg:after:content-['']">
            <p className="text-xs font-medium uppercase text-gray400">
              timezone
            </p>
            <p className="font-bold">{position.timezone}</p>
          </li>
          <li className="flex flex-col items-center gap-4 lg:items-start">
            <p className="text-xs font-medium uppercase text-gray400">ISP</p>
            <p className="font-bold">{position.isp}</p>
          </li>
        </ul>
      </form>
    </header>
  );
}

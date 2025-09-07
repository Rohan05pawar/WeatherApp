import { useContext, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { AppContext } from "../context/Context";

export default function SearchEngine() {
  const { query, setQuery, geoData, setGeoData, handleSelectedCity, showSuggestion, setShowSuggestion } = useContext(AppContext);

  return (
    <>
      <div className="bg-white h-auto rounded-lg w-full p-2">

        {/* Search Bar */}
        <section className="w-full h-8 flex items-center">
          <input
            className="w-full h-full focus:outline-none bg-white p-1 rounded-md"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={()=>setShowSuggestion(true)}
            placeholder="Search City..."
          />
          <button className="bg-blue-300 p-1 rounded-md w-[55px] h-[35px] flex justify-center items-center text-xl">
            <FaSearch />
          </button>
        </section>
      </div>


      {/* Suggestion of cities */}
      {showSuggestion && query ? geoData && (
        <div className="w-[93.3%] z-10 absolute bg-white h-[20vh] md:h-[30vh] overflow-y-scroll no-scrollbar flex p-2 rounded-md">
          <div className="w-full">
            <ul className="list-none w-full">

              {/* Render the list of cities according to the user query */}
              {geoData.map((data) => (
                <div onClick={()=>handleSelectedCity(data)} className="h-13 rounded-lg p-2 flex items-center cursor-pointer hover:bg-amber-100">
                  <li>
                    <div className="flex items-center gap-3">
                      <img
                        className="h-8"
                        src={`https://flagsapi.com/${data.country_code}/flat/32.png`}
                        alt={data.name}
                      />
                      <div className="flex items-start justify-center flex-col ">
                        <h2 className="text-[16px] font-semibold">
                          {data.name}
                        </h2>
                        <p className="text-xs">
                          {data.admin1}, {data.admin2}, {data.country}
                        </p>
                      </div>
                    </div>
                  </li>
                </div>
              ))}
            </ul>
          </div>
        </div>
      ): null}
    </>
  );
}

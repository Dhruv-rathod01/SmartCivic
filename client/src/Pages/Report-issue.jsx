
import Nav from "../Components/Nav";
import Sidebar from "../Components/Sidebar";
import categories from "../Components/Categories";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaSearch, FaTimes} from "react-icons/fa";

const Report = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  
  const filteredCategories = categories.filter((category) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      (category.title || "").toLowerCase().includes(query) ||
      (category.description || "").toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen w-full bg-[#0d1015] pt-16 text-white">

      <Nav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">

       
        <div
          className={`w-0 shrink-0 transition-all duration-300 ${
            sidebarOpen ? "md:w-60" : "md:w-20"
          }`}
        >
          <Sidebar isOpen={sidebarOpen} />
        </div>

        <main className="min-w-0 flex-1 p-3 text-white md:p-8 lg:p-8">

         
          <h1 className="text-2xl font-bold md:text-4xl">
            Raise a <span className="text-amber-400">Concern</span>
          </h1>

          <p className="mt-2 text-sm text-zinc-400 md:text-base">
            Report local issues and contribute to a better community.
          </p>

          
          <section className="mt-5 rounded-xl border border-zinc-800 bg-[#131720] p-3 md:mt-10 md:p-7">

           
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div className="min-w-0">

                <h2 className="text-xl font-bold md:text-2xl">
                  Report a New Issue
                </h2>

                <p className="mt-2 text-xs leading-5 text-zinc-400 md:text-base">
                  Select a category to begin your report. For urgent issues,
                  select Emergency Report.
                </p>

              </div>

             
              <div className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-zinc-800 bg-[#0d1015] px-4 py-3 transition focus-within:border-amber-400 lg:max-w-xs">

                <FaSearch className="shrink-0 text-sm text-zinc-500" />

                <input
                  type="text"
                  aria-label="Search categories"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search category..."
                  className="min-w-0 w-full bg-transparent text-base text-white outline-none placeholder:text-zinc-500 md:text-sm"
                />

                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="shrink-0 cursor-pointer p-1 text-zinc-400 transition hover:text-white"
                  >
                    <FaTimes />
                  </button>
                )}

              </div>

            </div>

            <div className="mt-5 flex items-center justify-between md:mt-8">

              <h3 className="text-sm font-semibold text-zinc-300">
                Select Category
              </h3>

              <span className="text-xs text-zinc-500">
                {filteredCategories.length}{" "}
                {filteredCategories.length === 1
                  ? "category"
                  : "categories"}
              </span>

            </div>

            
            <div className="mt-4 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3 xl:grid-cols-5">

              {filteredCategories.map((category) => {
                const isEmergency = category.emergency === true;

                return (
                  <Link
                    key={category.title}
                    to="/complain"
                    state={{ selectedCategory: category.title }}
                    className={`min-w-0 rounded-xl border p-5 text-center transition duration-300 ${
                      isEmergency
                        ? "border-red-500 bg-red-500/15 hover:border-red-400 hover:bg-red-500/25"
                        : "border-zinc-800 bg-[#0d1015] hover:border-amber-400"
                    }`}
                  >

                    <category.icon
                      className={`mx-auto mb-4 text-3xl ${
                        isEmergency
                          ? "text-red-500"
                          : "text-amber-400"
                      }`}
                    />

                    <h3
                      className={`break-words font-semibold ${
                        isEmergency ? "text-red-400" : "text-white"
                      }`}
                    >
                      {category.title}
                    </h3>

                    <p className="mt-2 break-words text-sm text-zinc-400">
                      {category.description}
                    </p>

                  </Link>
                );
              })}

            </div>

            {filteredCategories.length === 0 && (
              <div className="mt-5 rounded-xl border border-dashed border-zinc-700 bg-[#0d1015] p-8 text-center">

                <FaSearch className="mx-auto mb-3 text-2xl text-amber-400" />

                <h3 className="font-semibold">
                  No categories found
                </h3>

                <p className="mt-2 text-sm text-zinc-400">
                  Try searching with a different keyword.
                </p>

                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-4 cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
                >
                  Clear Search
                </button>

              </div>
            )}

          </section>        

        </main>
      </div>
    </div>
  );
};

export default Report;

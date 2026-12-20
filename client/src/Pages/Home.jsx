
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Nav from "../Components/Nav";
import Sidebar from "../Components/Sidebar";
import CivicMap from "../Components/CivicMap";

import {
  FaSearch,
  FaMapMarkerAlt,
  FaFileAlt,
  FaTimes,
  FaThLarge,
  FaMapMarkedAlt,
} from "react-icons/fa";

const Home = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [viewMode, setViewMode] = useState("feed");

  // Track expanded complaint descriptions
  const [expandedReports, setExpandedReports] = useState({});

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchHomeFeed = async () => {
      try {
        const response = await axios.get(`${API_URL}/home`, {
          withCredentials: true,
        });

        const data = response.data;

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.reports)
          ? data.reports
          : Array.isArray(data?.posts)
          ? data.posts
          : Array.isArray(data?.issues)
          ? data.issues
          : [];

        setReports(list);
        setLoading(false);
      } catch {
        navigate("/login", { replace: true });
      }
    };

    fetchHomeFeed();
  }, [API_URL, navigate]);

  // Search reports
  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(searchQuery.trim());
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setActiveSearch("");
  };

  // Expand or collapse complaint description
  const toggleDescription = (id) => {
    setExpandedReports((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const queryTerm = (activeSearch || searchQuery)
    .trim()
    .toLowerCase();

  const filteredReports = queryTerm
    ? reports.filter((item) => {
        const category = (item.category || "").toLowerCase();
        const location = (item.location || "").toLowerCase();
        const description = (item.description || "").toLowerCase();
        const status = (item.status || "Pending").toLowerCase();

        const username = (
          item.user?.username ||
          item.username ||
          item.user?.name ||
          item.postedBy ||
          ""
        ).toLowerCase();

        return (
          category.includes(queryTerm) ||
          location.includes(queryTerm) ||
          description.includes(queryTerm) ||
          status.includes(queryTerm) ||
          username.includes(queryTerm)
        );
      })
    : reports;

  return (
    <div className="min-h-screen w-full bg-[#0d1015] pt-16 text-zinc-100">

      {/* Navigation */}
      <Nav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">

        {/* Desktop Sidebar */}
        <div
          className={`w-0 shrink-0 transition-all duration-300 ${
            sidebarOpen ? "md:w-60" : "md:w-20"
          }`}
        >
          <Sidebar isOpen={sidebarOpen} />
        </div>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-3 text-white md:p-8 lg:p-8">

          {loading ? (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">

              <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-800 border-t-amber-400" />

              <p className="text-sm text-zinc-400">
                Loading your dashboard...
              </p>

            </div>
          ) : (
            <>
              {/* Mobile Heading */}
              <div className="md:hidden">

                <h1 className="text-2xl font-bold tracking-tight">
                  Explore{" "}
                  <span className="text-amber-400">Issues</span>
                </h1>

                <p className="mt-1 text-xs text-zinc-400">
                  Discover civic issues in your community.
                </p>

              </div>

              {/* Desktop Heading */}
              <div className="hidden md:block">

                <h1 className="text-4xl font-bold">
                  Find Issues in Your{" "}
                  <span className="text-amber-400">City</span>
                </h1>

                <p className="mt-2 text-zinc-400">
                  Report civic issues and help make your community better...
                </p>

              </div>

              {/* Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-4 flex w-full items-center gap-3 md:mt-5"
              >

                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-zinc-800 bg-[#131720] px-3 py-3 transition focus-within:border-amber-400 md:w-3/4 md:flex-none md:px-4">

                  <FaSearch className="shrink-0 text-sm text-zinc-400 md:text-base" />

                  <input
                    className="min-w-0 w-full bg-transparent text-base text-white outline-none placeholder:text-zinc-500"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);

                      if (!e.target.value.trim()) {
                        setActiveSearch("");
                      }
                    }}
                    placeholder="Search issues, location or user"
                  />

                  {/* Clear Search */}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="shrink-0 cursor-pointer p-1 text-zinc-400 transition hover:text-white"
                    >
                      <FaTimes />
                    </button>
                  )}

                  {/* Mobile Search Button */}
                  <button
                    type="submit"
                    aria-label="Search"
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-amber-400 text-zinc-950 transition active:scale-95 md:hidden"
                  >
                    <FaSearch className="text-xs" />
                  </button>

                </div>

                {/* Desktop Search Button */}
                <button
                  type="submit"
                  className="hidden cursor-pointer rounded-xl bg-amber-400 px-9 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300 md:block"
                >
                  Search
                </button>

              </form>

              {/* Feed Header */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 md:mt-10">

                <div className="flex w-full flex-wrap items-center justify-between gap-2 md:w-auto md:justify-start md:gap-5">

                  <h2 className="text-xl font-bold tracking-tight md:text-3xl">
                    Recent Issues
                  </h2>

                  {/* Feed and Map Toggle */}
                  <div className="flex shrink-0 items-center gap-1 rounded-xl border border-zinc-800 bg-[#131720] p-1">

                    <button
                      type="button"
                      aria-pressed={viewMode === "feed"}
                      onClick={() => setViewMode("feed")}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition md:gap-2 md:px-4 md:text-sm ${
                        viewMode === "feed"
                          ? "bg-amber-400 text-black"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <FaThLarge />
                      Feed
                    </button>

                    <button
                      type="button"
                      aria-pressed={viewMode === "map"}
                      onClick={() => setViewMode("map")}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition md:gap-2 md:px-4 md:text-sm ${
                        viewMode === "map"
                          ? "bg-amber-400 text-black"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <FaMapMarkedAlt />
                      Map
                    </button>

                  </div>
                </div>

                {/* Total Issues */}
                <div className="flex min-w-0 flex-wrap items-center gap-3 text-xs text-zinc-400 md:text-sm">

                  {queryTerm && (
                    <span className="break-all">
                      Matching{" "}
                      <span className="font-medium text-amber-400">
                        “{activeSearch || searchQuery}”
                      </span>
                    </span>
                  )}

                  <span>
                    {filteredReports.length}{" "}
                    {filteredReports.length === 1
                      ? "issue"
                      : "issues"}
                  </span>

                </div>

              </div>

              {/* Map View */}
              {viewMode === "map" ? (
                <CivicMap reports={filteredReports} />
              ) : filteredReports.length === 0 ? (

                /* Empty State */
                <div className="mt-5 rounded-xl border border-zinc-800 bg-[#131720] p-8 text-center text-sm text-zinc-400">
                  {queryTerm
                    ? `No issues match "${activeSearch || searchQuery}".`
                    : "No community reports posted yet."}
                </div>

              ) : (

                /* Community Reports Grid */
                <div className="mt-3 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-5 xl:grid-cols-3">

                  {filteredReports.map((item, idx) => {
                    const statusLabel = item.status || "Pending";

                    const posterUsername =
                      item.user?.username ||
                      item.username ||
                      item.user?.name ||
                      item.postedBy ||
                      "citizen";

                    const reportId = item._id || reports.indexOf(item);
                    const isExpanded = expandedReports[reportId];
                    const description = item.description || "";

                    return (
                      <article
                        key={reportId}
                        className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#131720] transition-colors hover:border-zinc-600"
                      >

                        {/* Card Header */}
                        <div className="flex items-center justify-between gap-2 px-3 py-2.5 md:gap-3 md:px-4 md:py-4">

                          <div className="flex min-w-0 items-center gap-2 md:gap-3">

                            {/* User Avatar */}
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-200 md:h-9 md:w-9 md:text-sm">
                              {posterUsername.charAt(0).toUpperCase()}
                            </div>

                            {/* Username and Date */}
                            <div className="min-w-0">

                              <p className="truncate text-xs font-semibold text-zinc-100 md:text-sm">
                                @{posterUsername}
                              </p>

                              <p className="mt-0.5 text-[10px] text-zinc-400 md:text-xs">
                                {item.date || item.createdAt
                                  ? new Date(
                                      item.date || item.createdAt
                                    ).toLocaleDateString("en-IN", {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    })
                                  : "Recent"}
                              </p>

                            </div>

                          </div>

                          {/* Complaint Status */}
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium md:text-xs ${
                              statusLabel === "Resolved"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : statusLabel === "In Progress"
                                ? "bg-sky-500/10 text-sky-400"
                                : "bg-amber-400/10 text-amber-400"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {statusLabel}
                          </span>

                        </div>

                        {/* Complaint Image */}
                        {item.photo ? (
                          <img
                            src={item.photo}
                            alt={item.category || "Reported issue"}
                            loading="lazy"
                            className="h-40 w-full bg-[#0d1015] object-cover md:aspect-video md:h-auto"
                          />
                        ) : (
                          <div className="flex h-28 w-full items-center justify-center bg-[#0d1015] text-zinc-600 md:aspect-video md:h-auto">
                            <FaFileAlt className="text-3xl" />
                          </div>
                        )}

                        {/* Complaint Details */}
                        <div className="flex flex-1 flex-col p-3 md:p-5">

                          {/* Category */}
                          <h3 className="text-base font-semibold leading-snug tracking-tight text-zinc-100 md:text-lg">
                            {item.category}
                          </h3>

                          {/* Mobile Description */}
                          <div className="mt-1.5 mb-3 md:hidden">

                            <p
                              className={`break-words text-sm leading-5 text-zinc-400 ${
                                isExpanded ? "" : "line-clamp-2"
                              }`}
                            >
                              {description}
                            </p>

                            {description.length > 65 && (
                              <button
                                type="button"
                                aria-expanded={!!isExpanded}
                                onClick={() => toggleDescription(reportId)}
                                className="mt-1 cursor-pointer py-1 text-xs font-medium text-amber-400"
                              >
                                {isExpanded
                                  ? "Show less"
                                  : "Read more"}
                              </button>
                            )}

                          </div>

                          {/* Desktop Description */}
                          <p className="mt-2 mb-5 hidden break-words text-sm leading-6 text-zinc-400 md:line-clamp-3">
                            {description}
                          </p>

                          {/* Complaint Location */}
                          <div className="mt-auto flex items-start gap-2 border-t border-zinc-800 pt-2.5 text-xs leading-5 text-zinc-400 md:gap-2.5 md:pt-3.5">

                            <FaMapMarkerAlt className="mt-1 shrink-0 text-zinc-500" />

                            <span className="min-w-0 break-words">
                              {item.location || "Location unavailable"}
                            </span>

                          </div>

                        </div>

                      </article>
                    );
                  })}

                </div>
              )}
            </>
          )}

        </main>
      </div>
    </div>
  );
};

export default Home;

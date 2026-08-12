import React, { useEffect, useState } from "react";
import { CiHeart, CiSearch, CiCircleRemove } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import { getvideos, setCategory } from "../redux/videoSlice";
import { Link } from "react-router-dom";

const Header = () => {

    const dispatch = useDispatch();
    const [input, setInput] = useState("");

    const favourites = useSelector(
        (state) => state.favourite.favourite
    );

    const category = useSelector(
        (state) => state.videos.category
    );


    // =========================
    // SEARCH
    // =========================

    const handleSearch = () => {

        dispatch(
            getvideos({
                search: input,
                category: category
            })
        );

        setInput("");
    };


    // =========================
    // CANCEL / CLEAR
    // =========================

    const handleCancel = () => {

        // input clear
        setInput("");
      
    };


    // =========================
    // CATEGORY INPUT ME SHOW
    // =========================

    useEffect(() => {

        setInput(category);

    }, [category]);


    // =========================
    // INITIAL API CALL
    // =========================

    useEffect(() => {

        dispatch(
            getvideos({
                search: "",
                category: ""
            })
        );

    }, [dispatch]);


    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

                {/* Top Row */}

                <div className="flex items-center justify-between gap-4">

                    {/* Logo */}

                    <Link to="/">
                        <h1 className="text-xl sm:text-2xl font-bold">
                            Video<span className="text-blue-600">Hub</span>
                        </h1>
                    </Link>


                    {/* Favourite */}

                    <Link
                        to="/favourites"
                        className="md:order-3"
                    >

                        <div className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100">

                            <CiHeart className="text-3xl text-gray-700" />

                            {favourites.length > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-semibold">
                                    {favourites.length}
                                </span>
                            )}

                        </div>

                    </Link>


                    {/* Desktop Search */}

                    <div className="hidden md:flex flex-1 max-w-xl md:order-2">

                        <SearchBox
                            input={input}
                            setInput={setInput}
                            handleSearch={handleSearch}
                            handleCancel={handleCancel}
                        />

                    </div>

                </div>


                {/* Mobile Search */}

                <div className="mt-4 md:hidden">

                    <SearchBox
                        input={input}
                        setInput={setInput}
                        handleSearch={handleSearch}
                        handleCancel={handleCancel}
                    />

                </div>

            </div>

        </header>
    );
};


const SearchBox = ({
    input,
    setInput,
    handleSearch,
    handleCancel,
}) => {

    return (

        <div className="flex w-full">

            <div className="relative flex-1">

                {/* Search Icon */}

                <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-gray-400" />


                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}

                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch();
                        }
                    }}

                    placeholder="Search videos..."

                    className="w-full border border-gray-300 rounded-l-xl py-2.5 pl-10 pr-10 outline-none focus:border-blue-500"
                />


                {/* Cancel Button */}

                {input && (
                    <button
                        onClick={handleCancel}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                    >
                        <CiCircleRemove className="text-xl" />
                    </button>
                )}

            </div>


            {/* Search Button */}

            <button
                onClick={handleSearch}
                className="px-4 sm:px-6 bg-blue-600 text-white rounded-r-xl hover:bg-blue-700 transition"
            >
                Search
            </button>

        </div>
    );
};


export default Header;


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { removefavourite } from "../redux/favouriteSlice";

import { IoMdHeart } from "react-icons/io";
import { FiEye, FiMessageCircle } from "react-icons/fi";
import { MdPersonOutline } from "react-icons/md";

const Favourites = () => {

    const dispatch = useDispatch();

    const favourites = useSelector(
        (state) => state.favourite.favourite
    );

    return (
        <main className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

                {/* Header */}

                <div className="mb-6">

                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Favourites
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {favourites.length} saved videos
                    </p>

                </div>


                {/* Empty State */}

                {favourites.length === 0 ? (

                    <div className="
                        flex
                        min-h-75
                        flex-col
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-dashed
                        border-gray-300
                        bg-white
                        px-5
                        text-center
                    ">

                        <IoMdHeart className="text-5xl text-gray-300" />

                        <h2 className="mt-4 text-lg font-semibold text-gray-800">
                            No favourites yet
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Add videos to your favourites and they will appear here.
                        </p>

                        <Link
                            to="/"
                            className="
                                mt-5
                                rounded-lg
                                bg-blue-600
                                px-5
                                py-2
                                text-sm
                                font-medium
                                text-white
                                transition
                                hover:bg-blue-700
                            "
                        >
                            Explore Videos
                        </Link>

                    </div>

                ) : (

                    /* ================= GRID ================= */

                    <div className="
                        grid
                        grid-cols-1
                        gap-5
                        sm:grid-cols-2
                        lg:grid-cols-3
                        xl:grid-cols-4
                    ">

                        {favourites.map((f) => (

                            <div
                                key={f.id}
                                className="
                                    overflow-hidden
                                    rounded-xl
                                    border
                                    border-gray-200
                                    bg-white
                                    shadow-sm
                                    transition
                                    hover:shadow-md
                                "
                            >

                                {/* Video */}

                                <div className="relative">

                                    <video
                                        className="
                                            aspect-video
                                            w-full
                                            object-cover
                                            bg-gray-100
                                        "
                                        src={f.videos.medium.url}
                                        poster={f.videos.medium.thumbnail}
                                        controls
                                    />


                                    {/* Remove Favourite */}

                                    <button
                                        onClick={() =>
                                            dispatch(
                                                removefavourite(f.id)
                                            )
                                        }
                                        className="
                                            absolute
                                            right-3
                                            top-3
                                            flex
                                            h-9
                                            w-9
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-black/50
                                            backdrop-blur-sm
                                            transition
                                            hover:scale-110
                                        "
                                    >

                                        <IoMdHeart className="text-xl text-red-500" />

                                    </button>


                                    {/* Duration */}

                                    <span className="
                                        absolute
                                        bottom-3
                                        right-3
                                        rounded
                                        bg-black/70
                                        px-2
                                        py-1
                                        text-[11px]
                                        text-white
                                    ">
                                        {f.duration}s
                                    </span>

                                </div>


                                {/* Content */}

                                <div className="p-3">

                                    {/* Title */}

                                    <h2 className="
                                        line-clamp-2
                                        min-h-10
                                        text-sm
                                        font-semibold
                                        leading-5
                                        text-gray-900
                                    ">
                                        {f.name}
                                    </h2>


                                    {/* User */}

                                    <div className="
                                        mt-2
                                        flex
                                        items-center
                                        gap-1.5
                                        text-xs
                                        text-gray-500
                                    ">

                                        <MdPersonOutline className="text-base" />

                                        <span className="truncate">
                                            {f.user}
                                        </span>

                                    </div>


                                    {/* Stats */}

                                    <div className="
                                        mt-3
                                        flex
                                        items-center
                                        gap-4
                                        border-t
                                        border-gray-100
                                        pt-3
                                        text-xs
                                        text-gray-500
                                    ">

                                        <span className="flex items-center gap-1">
                                            <FiEye />
                                            {f.views?.toLocaleString()}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <IoMdHeart className="text-red-500" />
                                            {f.likes?.toLocaleString()}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <FiMessageCircle />
                                            {f.comments?.toLocaleString()}
                                        </span>

                                    </div>


                                    {/* Watch */}

                                    <Link
                                        to={f.pageURL}
                                        target="_blank"
                                        className="
                                            mt-3
                                            flex
                                            w-full
                                            items-center
                                            justify-center
                                            rounded-lg
                                            bg-blue-600
                                            py-2
                                            text-sm
                                            font-medium
                                            text-white
                                            transition
                                            hover:bg-blue-700
                                        "
                                    >
                                        Watch on Pixabay
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </main>
    );
};

export default Favourites;
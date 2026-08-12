import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
    addfavourite,
    removefavourite,
} from "../redux/favouriteSlice";

import { IoMdHeart } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FiEye, FiMessageCircle } from "react-icons/fi";
import { MdPersonOutline } from "react-icons/md";

const VideoCard = ({ v }) => {

    const dispatch = useDispatch();

    const favourites = useSelector(
        (state) => state.favourite.favourite
    );

    const isFavourite = favourites.some(
        (f) => f.id === v.id
    );

    const handleFavourite = () => {

        if (isFavourite) {
            dispatch(removefavourite(v.id));
        } else {
            dispatch(addfavourite(v));
        }

    };

    return (
        <div className="
            overflow-hidden
            rounded-xl
            border border-gray-200
            bg-white
            shadow-sm
            transition
            hover:shadow-md
        ">

            {/* Video */}

            <div className="relative">

                <video
                    className="
                        aspect-video
                        w-full
                        object-cover
                        bg-gray-100
                    "
                    src={v.videos.medium.url}
                    poster={v.videos.medium.thumbnail}
                    controls
                />

                {/* Favourite */}

                <button
                    onClick={handleFavourite}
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
                        hover:bg-black/70
                    "
                >
                    {isFavourite ? (
                        <IoMdHeart className="text-xl text-red-500" />
                    ) : (
                        <CiHeart className="text-2xl text-white" />
                    )}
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
                    {v.duration}s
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
                    {v.name}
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
                        {v.user}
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
                        {v.views?.toLocaleString()}
                    </span>

                    <span className="flex items-center gap-1">
                        <IoMdHeart />
                        {v.likes?.toLocaleString()}
                    </span>

                    <span className="flex items-center gap-1">
                        <FiMessageCircle />
                        {v.comments?.toLocaleString()}
                    </span>

                </div>


            


                {/* Watch */}

                <Link
                    to={v.pageURL}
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
                    Watch
                </Link>

            </div>

        </div>
    );
};

export default VideoCard;
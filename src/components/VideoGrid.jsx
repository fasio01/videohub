import React from "react";
import VideoCard from "./VideoCard";
import Loading from "./Loading";

const VideoGrid = ({ videos, loading }) => {

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="w-full">

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {videos.length === 0 ? (

          <div className="flex min-h-75 items-center justify-center">
            <p className="text-sm text-gray-500">
              No videos found
            </p>
          </div>

        ) : (

          <div className="
                        grid
                        grid-cols-1
                        gap-5
                        sm:grid-cols-2
                        lg:grid-cols-3
                        xl:grid-cols-4
                    ">

            {videos.map((v) => (
              <VideoCard
                key={v.id}
                v={v}
              />
            ))}

          </div>

        )}

      </div>

    </section>
  );
};

export default VideoGrid;
import React from 'react'

const Loading = () => {
  return (
   <div className="w-full p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4  gap-6">
        {[1, 2, 3, 4, 5, 6,7,8].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm animate-pulse"
          >
            {/* Image */}
            <div className="h-48 w-full rounded-lg bg-gray-200" />

            {/* Title */}
            <div className="mt-4 h-5 w-3/4 rounded bg-gray-200" />

            {/* Description */}
            <div className="mt-3 h-4 w-full rounded bg-gray-200" />
            <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />

            {/* Button */}
            <div className="mt-5 h-10 w-28 rounded-lg bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loading
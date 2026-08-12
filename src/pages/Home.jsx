import { useDispatch, useSelector } from "react-redux";
import { getvideos, setCategory } from "../redux/videoSlice";
import VideoGrid from "../components/VideoGrid";
import { useEffect } from "react";

const Home = () => {

    const categories = [
        "all",
        "backgrounds",
        "fashion",
        "nature",
        "science",
        "education",
        "health",
        "places"
    ];

    const dispatch = useDispatch();

    const { videos, loading } = useSelector(
        (state) => state.videos
    );


    const handleCategory = (selectedCategory) => {

        const newCategory =
            selectedCategory === "all"
                ? ""
                : selectedCategory;


        // Redux mein category save karo
        dispatch(setCategory(newCategory));


        // Category ki videos lao
        dispatch(
            getvideos({
                search: "",
                category: newCategory
            })
        );
    };


    // Initial videos
    useEffect(() => {

        dispatch(
            getvideos({
                search: "",
                category: ""
            })
        );

    }, [dispatch]);


    return (
        <main className="min-h-screen bg-gray-50">

            {/* Categories */}

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">

                <div className="
                    flex
                    gap-2
                    justify-center
                    flex-wrap
                    overflow-x-auto
                    pb-3
                    scrollbar-hide
                ">

                    {categories.map((category) => (

                        <button
                            key={category}
                            onClick={() => handleCategory(category)}
                            className="
                                shrink-0
                                px-4
                                py-2
                                rounded-full
                                text-sm
                                font-medium
                                capitalize
                                border
                                border-gray-200
                                bg-white
                                text-gray-600
                                hover:bg-blue-50
                                hover:text-blue-600
                                hover:border-blue-300
                                transition
                            "
                        >
                            {category}
                        </button>

                    ))}

                </div>

            </section>


            <VideoGrid
                videos={videos}
                loading={loading}
            />

        </main>
    );
};

export default Home;
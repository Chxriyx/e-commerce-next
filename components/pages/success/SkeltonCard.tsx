export default function SkeletonCard() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-black-600">
            {/*sleton fro logo rounded cennter */}
            <div className="w-24 h-24 rounded-full bg-gray-300 animate-pulse"></div>
            {/* skelton for the title center  */}
            <div className="w-1/2 h-6 mt-4 rounded bg-gray-300 animate-pulse"></div>
            {/* skelton for the description center  */}
            <div className="w-2/3 h-12 mt-4 rounded bg-gray-300 animate-pulse"></div>

            {/* sleton for the table center */}
            <div className="w-2/3 h-[353px] mt-4 rounded bg-gray-300 animate-pulse"></div>

            {/* skelton for the two  buttons center */}
            <div className="w-full md:w-2/3 h-24 flex flex-col md:flex-row justify-center gap-4 md:gap-8 items-center mt-4">
                <div className="w-full md:w-1/3 h-12 mt-4 rounded bg-gray-300 animate-pulse"></div>
                <div className="w-full md:w-1/3 h-12 mt-4 rounded bg-gray-300 animate-pulse"></div>
            </div>




        </div>
    );
}

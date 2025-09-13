import PageNotFoundImg from "@/public/images/page-not-found-img.png"
import ArrowRightImg from "@/public/images/arrow-right.svg"

function PageNotFound() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-center items-center py-4">
                <img src={PageNotFoundImg.src} className='h-72' alt="Prince2 Business" />
            </div>
            <div className="flex justify-center items-center py-4">
                <h1 className="text-3xl font-semibold text-center">Oops, that page doesn't exist!</h1>
            </div>
            <div className="flex justify-center items-center py-4">
                <p className="text-lg font-medium text-ash-400 text-center">The page you were looking for seems to be missing. But don't worry, we have plenty of other resources and <br/> tools for your Prince2 project management needs.</p>
            </div>
            <div className="flex justify-center items-center py-8">
                <a href="/" target="_blank" rel="noopener noreferrer">
                    <button className="bg-black-600 flex justify-center items-center gap-3 rounded-lg text-white text-sm md:text-sm font-medium py-3 px-8 transition-colors duration-300 ease-in-out text-nowrap">
                    <img src={ArrowRightImg.src} alt="" />
                        Return back to homepage
                    </button>
                </a>
            </div>
        </div>
    )
}

export default PageNotFound

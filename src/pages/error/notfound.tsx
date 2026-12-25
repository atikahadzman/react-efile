export default function Error404() {
    const title = "ERROR";
    return (
        <div className="bg-white relative z-1 flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
            <h1 className="mb-8 text-2xl font-bold text-gray-800 xl:text-[64px] dark:text-white/90">
                {title}
            </h1>
            <div className="mx-auto w-full max-w-60.5 text-center sm:max-w-118">
                <img
                    src="/error/404.svg"
                    alt="404"
                    className="dark:hidden"
                    width={472}
                    height={152}
                />
                <img
                    src="/error/404-dark.svg"
                    alt="404"
                    className="hidden dark:block"
                    width={472}
                    height={152}
                />
            </div>
        </div>
    );
}
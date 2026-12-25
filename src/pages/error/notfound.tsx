import { useNavigate } from "react-router-dom";

export default function Error404() {
    const title = "ERROR";
    const homeHref = "/dashboard";
    const navigate = useNavigate();

    return (
        <div className="bg-white relative z-1 flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
            <h1 className="mb-8 text-2xl font-bold text-slate-800 xl:text-[64px] dark:text-white/90">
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

                <p className="mt-10 mb-6 text-gray-700 sm:text-lg dark:text-slate-700">
                    We can't seem to find the page you are looking for!
                </p>

                <button
                    type="button"
                    onClick={() => navigate(homeHref)}
                    className="w-full border border-[#E5E5E5] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#000b1b] hover:text-[#8d949e] transition-colors"
                >
                    Go to dashboard
                </button>
            </div>
        </div>
    );
}
import UrlForm from '../components/UrlForm'

const HomePage = () => {
    return (
        <main className="relative min-h-[calc(100vh-73px)] overflow-hidden bg-[#f7f5ef] px-5 py-12 text-[#20251f] sm:py-20">
            <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#d9e9d2]/80 blur-2xl sm:h-[28rem] sm:w-[28rem]"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#f4dfb8]/80 blur-2xl sm:h-[28rem] sm:w-[28rem]"
            />

            <div className="relative mx-auto max-w-6xl">
                <section className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#d6dfd1] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#42634c]">
                        <span className="h-2 w-2 rounded-full bg-[#77a66f]" />
                        Simple, fast, and private
                    </span>

                    <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                        Long link?
                        <br />
                        <span className="font-serif font-medium italic text-[#527b56]">
                            Make it short.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#6b7068] sm:text-lg">
                        Turn long URLs into clean, shareable links in one click.
                    </p>

                    <div className="mt-10 text-left">
                        <UrlForm />
                    </div>
                </section>

                <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
                    {[
                        ['Fast', 'Create a short link instantly'],
                        ['Simple', 'No setup or extra steps'],
                        ['Shareable', 'Use your link anywhere'],
                    ].map(([title, description]) => (
                        <div key={title} className="rounded-2xl border border-white/80 bg-white/65 p-4 backdrop-blur-sm">
                            <p className="text-sm font-semibold text-[#315c45]">{title}</p>
                            <p className="mt-1 text-xs leading-5 text-[#6b7068]">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default HomePage
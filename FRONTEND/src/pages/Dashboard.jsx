import UrlForm from '../components/UrlForm'
import UserUrl from '../components/userUrl'

const Dashboard = () => {
  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#f7f5ef] px-5 py-10 text-[#20251f] sm:py-14">
      <div className="mx-auto max-w-5xl">
        <header className="rounded-3xl border border-[#e2e4dd] bg-[#315c45] px-6 py-8 text-white shadow-[0_20px_60px_-30px_rgba(49,92,69,0.65)] sm:px-9 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c9d9c8]">Your workspace</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Link dashboard</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#dce8da]">
            Create short links, review your full URLs, and keep track of every click.
          </p>
        </header>

        <section aria-labelledby="create-link-heading" className="mt-8 rounded-3xl border border-[#e8e5dc] bg-white p-5 shadow-[0_16px_50px_-30px_rgba(47,65,48,0.35)] sm:p-7">
          <div className="mb-5">
            <h2 id="create-link-heading" className="text-xl font-semibold text-[#41483f]">Create a short URL</h2>
            <p className="mt-1 text-sm text-[#71806e]">Paste a destination and optionally choose a custom slug.</p>
          </div>
          <UrlForm />
        </section>

        <section aria-labelledby="your-links-heading" className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="your-links-heading" className="text-xl font-semibold text-[#41483f]">Your URLs</h2>
              <p className="mt-1 text-sm text-[#71806e]">All links associated with your account.</p>
            </div>
          </div>
          <div className="mt-5">
            <UserUrl />
          </div>
        </section>
      </div>
    </main>
  )
}

export default Dashboard
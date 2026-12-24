import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUserAllUrls } from '../api/user.api'
import { apiBaseUrl } from '../utils/axiosInstance'

const UserUrl = () => {
    const [copiedId, setCopiedId] = useState(null)
    const { data, isLoading, error } = useQuery({
        queryKey: ['userUrls'],
        queryFn: getUserAllUrls,
        retry: (failureCount, queryError) =>
            queryError.status !== 401 && failureCount < 3,
    })
    const urls = data?.urls ?? data ?? []

    const copyUrl = async (url) => {
        try {
            await navigator.clipboard.writeText(url.short_url ?? url.shortUrl)
            setCopiedId(url._id ?? url.id)
            window.setTimeout(() => setCopiedId(null), 2000)
        } catch {
            setCopiedId(null)
        }
    }

    if (isLoading) {
        return (
            <div className="rounded-2xl border border-[#e8e5dc] bg-white p-6">
                <p className="text-sm text-[#71806e]">Loading your URLs…</p>
            </div>
        )
    }

    if (error) {
        return (
            <p role="alert" className="text-sm text-red-600">
                {error instanceof Error ? error.message : 'Unable to load your URLs.'}
            </p>
        )
    }

    if (urls.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-[#ccd7c8] bg-white p-8 text-center">
                <p className="font-semibold text-[#41483f]">No URLs created yet</p>
                <p className="mt-1 text-sm text-[#71806e]">Your shortened links will appear here.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {urls.reverse().map((url) => (
                <article
                    key={url._id ?? url.id}
                    className="rounded-2xl border border-[#e8e5dc] bg-white p-5 shadow-[0_16px_50px_-25px_rgba(47,65,48,0.28)]"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-wide text-[#71806e]">
                                Short URL
                            </p>
                            <a
                                href={`${apiBaseUrl}/${url.short_url}`}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-1 block break-all text-sm font-semibold text-[#315c45] underline decoration-[#adc4a6] underline-offset-4"
                            >
                                {`${apiBaseUrl}/${url.short_url}`}
                            </a>

                            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#71806e]">
                                Full URL
                            </p>
                            <a
                                href={url.full_url ?? url.fullUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-1 block break-all text-sm text-[#626b60] hover:text-[#315c45]"
                            >
                                {url.full_url ?? url.fullUrl}
                            </a>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            <span className="rounded-lg bg-[#f2f6ef] px-3 py-2 text-sm font-semibold text-[#52634f]">
                                {url.clicks} {url.clicks === 1 ? 'click' : 'clicks'}
                            </span>
                            <button
                                type="button"
                                onClick={() => copyUrl(url)}
                                className="rounded-lg border border-[#d7e2d2] bg-white px-4 py-2 text-sm font-semibold text-[#315c45] transition hover:bg-[#f8faf6]"
                            >
                                {copiedId === (url._id ?? url.id) ? 'Copied!' : 'Copy URL'}
                            </button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default UserUrl
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { createShortUrl } from '../api/shortUrl.api'
import { useQueryClient } from '@tanstack/react-query'

const UrlForm = () => {
    const queryClient = useQueryClient()
    const [url, setUrl] = useState('')
    const [customSlug, setCustomSlug] = useState('')
    const [shortUrl, setShortUrl] = useState('')
    const [copied, setCopied] = useState(false)
    const [copyError, setCopyError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(shortUrl)
            setCopied(true)
            setCopyError('')
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopyError('Could not copy. Please select and copy the link manually.')
        }
    }


    const handleSubmit = async () => {
        if (isLoading) return

        setIsLoading(true)
        setError('')
        setShortUrl('')

        try {
            const data = await createShortUrl(url, customSlug)
            await queryClient.invalidateQueries({ queryKey: ['userUrls'] })
            setShortUrl(data)
        } catch (submitError) {
            setError(
                submitError instanceof Error
                    ? submitError.message
                    : 'Unable to shorten this link.'
            )
        } finally {
            setIsLoading(false)
        }
    }

    return (

        <div className="rounded-2xl border border-[#e8e5dc] bg-white p-3 text-left shadow-[0_16px_50px_-25px_rgba(47,65,48,0.28)] sm:p-5">
            <label
                htmlFor="url"
                className="mb-2 block px-1 text-sm font-semibold text-[#41483f]"
            >
                Paste your link here
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    disabled={isLoading}
                    id="url"
                    type="url"
                    value={url}
                    onInput={(event) => { setUrl(event.target.value) }}
                    placeholder="https://example.com/a-very-long-link"
                    className="min-w-0 flex-1 rounded-xl border border-[#e2e4dd] bg-[#fbfbf8] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a2a69d] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
                />
                {isAuthenticated && (
                    <input
                        id="custom-slug"
                        type="text"
                        value={customSlug}
                        onInput={(event) => setCustomSlug(event.target.value)}
                        placeholder="Custom Url (Optional)"
                        aria-label="Custom slug"
                        className="min-w-0 rounded-xl border border-[#e2e4dd] bg-[#fbfbf8] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a2a69d] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15 sm:w-36"
                    />
                )}
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    aria-busy={isLoading}
                    className="rounded-xl bg-[#315c45] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244a36]"
                >
                    {isLoading ? 'Shortening…' : <>Shorten link <span aria-hidden="true">→</span></>}
                </button>
            </div>



            <div className="mt-4 rounded-xl border border-[#dce5d8] bg-[#f2f6ef] p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#71806e]">Your short link</p>
                {shortUrl && (
                    <div
                        aria-live="polite"
                        className="mt-4 flex flex-col gap-3 rounded-xl bg-[#f2f6ef] p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div className="min-w-0">
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#71806e]">
                                Your short link
                            </p>
                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="break-all text-sm font-semibold text-[#315c45] underline decoration-[#adc4a6] underline-offset-4"
                            >
                                {shortUrl}
                            </a>
                        </div>
                        {copyError && (
                            <p role="alert" className="mt-2 text-sm text-red-600">
                                {copyError}
                            </p>
                        )}
                        <button
                            type="button"
                            onClick={copyLink}
                            className={`shrink-0 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${copied
                                ? 'border-[#315c45] bg-[#315c45] text-white'
                                : 'border-[#d7e2d2] bg-white text-[#315c45] hover:bg-[#f8faf6]'
                                }`}
                        >
                            {copied ? 'Copied!' : 'Copy link'}
                        </button>
                    </div>
                )}
                {error && (
                    <p role="alert" className="mt-3 text-sm text-red-600">
                        {error}
                    </p>
                )}
            </div>
        </div>

    )
}

export default UrlForm
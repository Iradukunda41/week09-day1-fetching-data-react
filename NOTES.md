# NOTES: Limits of useEffect fetching I noticed

1. **No caching.** When I went from page 2 back to page 1, the app showed
   "Loading products..." and downloaded page 1 again.
2. **No deduplication.** The category list was fetched separately in
   different components, and in development every request ran twice
   because of StrictMode.
3. **No invalidation after mutations.** A product I added only existed in
   local state, so it disappeared when I changed page or reloaded.
4. **A lot of repeated code.** Each hook needed its own loading, error and
   AbortController logic.
5. **No retry or background refresh.** When a request failed, nothing
   tried again.

These are the problems React Query solves.

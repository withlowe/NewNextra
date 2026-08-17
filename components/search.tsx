/**
 * Presentational only, matching the previous theme: the old build shipped this
 * input without a search index behind it, so it never returned results.
 */
export function Search() {
  return (
    <div className="nextra-search relative w-full md:w-64">
      <input
        type="search"
        className="appearance-none border rounded py-2 px-3 leading-tight focus:outline-none focus:ring w-full"
        placeholder={'Search ("/" to focus)'}
      />
    </div>
  );
}

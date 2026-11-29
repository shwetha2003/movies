# MovieFinder React

React refactor of MovieFinder. Search OMDb by title, sort the displayed results,
and open a shareable details URL for a title.

## Run locally

1. Install Node.js 22.12 or newer and run `npm ci`.
2. Copy `.env.example` to `.env.local` and set `VITE_OMDB_API_KEY` to your [OMDb API key](https://www.omdbapi.com/apikey.aspx).
3. Run `npm run dev` and open the local URL Vite prints.

Run `npm run build` to generate `dist/` for a static host and `npm run preview`
to preview the build. Set the same environment variable in your host before
building. Vite includes client environment variables in the browser bundle.
Hash routes allow details URLs to work on static hosts without rewrite rules.

## Review

Search for **Avengers**, try the four sort options, then open a card. Check
the movie's plot, cast and IMDb rating. Select **Back to movies** and verify
that the same query and sort are still applied. Refresh a details URL to test
direct navigation.

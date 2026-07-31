/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  /* NOTE: `next build` warns that it inferred the workspace root as
     C:\Users\Mukesh, because a stray package-lock.json sits in the home
     directory alongside this project's own.

     Setting turbopack.root here to pin it DOES silence the warning and builds
     correctly — but it left `next dev` accepting connections without ever
     serving a response. Reverted: a cosmetic build warning is not worth a
     hung dev server.

     The real fix is to delete C:\Users\Mukesh\package-lock.json if nothing
     needs it, which removes the ambiguity at source. Builds are unaffected in
     the meantime — output/ is generated correctly either way. */
  trailingSlash: true,
};

export default nextConfig;

import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Affiliate Disclosure",
  description: "How GardenMD uses Amazon Associates links and how that does or doesn't affect what's recommended.",
  path: "/affiliate-disclosure"
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-prose px-4 py-10 md:px-6">
      <h1 className="font-serif text-4xl text-green-dark">Affiliate Disclosure</h1>
      <p className="mt-5">
        GardenMD is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate we earn from qualifying purchases.
      </p>
      <p className="mt-4">
        Tool references are intended to support a specific diagnosis or fix, not replace hands-on checks. We link to a product only when it addresses a problem covered elsewhere on the site.
      </p>
    </div>
  );
}

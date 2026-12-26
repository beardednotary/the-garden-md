import Link from "next/link";

/** Amazon's required statement. Show it next to any group of product links. */
export function AffiliateDisclosure() {
  return (
    <p className="mt-3 text-xs text-muted">
      As an Amazon Associate we earn from qualifying purchases. See our{" "}
      <Link href="/affiliate-disclosure" className="underline-offset-4 hover:underline">
        affiliate disclosure
      </Link>
      .
    </p>
  );
}

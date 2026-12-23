import { PagePanel } from "@/components/layout";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description:
    "There’s nothing at this address. Your notifications are one click away.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PagePanel>
      <header className="flex flex-wrap items-center justify-between gap-x-1 gap-y-3 md:pl-0.5">
        <h1 className="v-panel-title">Page not found</h1>
        <Link href="/" className="v-panel-action">
          Back to notifications
        </Link>
      </header>
      <div className="mt-6 flex items-center gap-3.25 rounded-row bg-very-light-grayish-blue p-4 md:mt-7.75 md:mb-7.5 md:gap-4.75 md:px-5 md:text-body">
        <span
          aria-hidden="true"
          className="grid size-9.75 shrink-0 place-items-center rounded-full bg-blue font-extrabold text-white md:size-11.25"
        >
          404
        </span>
        <div>
          <p>There’s nothing at this address.</p>
          <p className="mt-0.75 text-grayish-blue">
            Your notifications are one click away.
          </p>
        </div>
      </div>
    </PagePanel>
  );
}

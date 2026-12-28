import type { Metadata } from "next";
import { Suspense } from "react";
import { Wordmark } from "@/components/Nav";
import { Screen } from "@/components/Screen";
import { SERVICE_MEDIA } from "@/content/reel";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Client Login",
  robots: { index: false, follow: false },
};

const FILM = SERVICE_MEDIA["/services/brand-films"];

export default function LoginPage() {
  return (
    <main className="min-h-svh grid lg:grid-cols-[1.35fr_1fr]">
      <div className="hidden lg:block relative">
        <div className="absolute inset-0 *:h-full">
          <Screen media={FILM} priority sizes="58vw" className="h-full rounded-none [&_img]:object-[18%_50%] [&_video]:object-[18%_50%]" />
        </div>
        <p className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/70 to-transparent px-8 pt-16 pb-7 text-[0.92rem] text-ink/85">
          {FILM.credit}
        </p>
      </div>
      <div className="flex flex-col justify-center px-6 py-14 sm:px-14">
        <div className="w-full max-w-100 mx-auto">
          <Wordmark className="mb-14 block" />
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

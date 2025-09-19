'use client';
import Image from 'next/image';
import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="flex w-full flex-col items-center justify-center gap-5 pt-[92px]">
          <Image
            width={350}
            height={400}
            priority={true}
            src="/image/app-error.webp"
            alt="Error page image"
          />
          <div className="flex flex-col items-center gap-2">
            <p className="text-8xl font-bold">500</p>
            <h2 className="text-4xl font-bold uppercase">
              Internal Server Error
            </h2>
            <button onClick={() => reset()}>Try again</button>
          </div>
        </div>
      </body>
    </html>
  );
}

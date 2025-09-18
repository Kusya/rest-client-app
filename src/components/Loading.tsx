import { memo } from 'react';

export const Loading = memo(function Loading() {
  const basicStyle = "w-2 bg-primary rounded-2xl wave h-6"

  return (
    <div className="flex flex-col items-center gap-2 justify-center w-full">
      <div className="flex gap-2">
        <div className={basicStyle} style={{ animationDelay: '0ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '100ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '200ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '300ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '400ms' }}></div>
        <div className={basicStyle} style={{ animationDelay: '500ms' }}></div>
      </div>
      <p className="text-2xl font-bold">LOADING</p>
    </div>
  );
});

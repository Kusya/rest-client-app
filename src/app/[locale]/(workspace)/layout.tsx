import { PropsWithChildren } from 'react';
import { NavLinksWrapper } from '@/components/NavLinksWrapper';

export default function WorkspaceLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex h-[82vh] w-full">
      <aside className="bg-menu h-full w-2xs p-5">
        <NavLinksWrapper
          wrapperStyles="flex flex-col gap-5"
          linkStyles="no-link-decoration nav-link flex items-center gap-2"
        />
      </aside>
      <div className="flex w-full overflow-y-auto">{children}</div>
    </div>
  );
}

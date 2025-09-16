import { HeaderRow } from './header';

export type RequestContent = {
  url: string;
  method: string;
  headers: HeaderRow[];
  body?: string;
};

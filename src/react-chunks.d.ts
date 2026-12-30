import type {ComponentType, FunctionComponent} from 'react';

type Ignore = RegExp | ((href: string, link: HTMLAnchorElement) => boolean);

interface QuicklinkOptions {
  el?: ParentNode;
  priority?: boolean;
  origins?: readonly string[];
  ignores?: Ignore | readonly Ignore[];
  timeout?: number;
  timeoutFn?: (callback: () => void, options: {timeout: number}) => void;
  throttle?: number;
  limit?: number;
  onError?: (error: Error) => void;
}

export function withQuicklink<Props extends object>(
  Component: ComponentType<Props>,
  options?: QuicklinkOptions,
): FunctionComponent<Props>;

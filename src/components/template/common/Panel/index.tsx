import React from 'react';

type PanelProps = {
  hasHeader?: boolean;
  title?: string | undefined;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  hasBodyPadding?: boolean;
  bodyMaxHeight?: number;
} & React.HTMLAttributes<HTMLDivElement>;

export default function Panel({
  title,
  headerRight,
  footer,
  hasHeader = false,
  children,
  hasBodyPadding = true,
  bodyMaxHeight,
  ...rest
}: PanelProps) {
  return (
    <div className="relative rounded-md bg-white shadow-1 dark:bg-boxdark" {...rest}>
      {hasHeader && (
        <div className="flex items-center justify-between border-b border-b-stroke p-4 dark:border-boxdark-2">
          {title && <h1 className="text-base text-meta-4 dark:text-white">{title}</h1>}
          {headerRight && headerRight}
        </div>
      )}
      <div
        className={`${hasBodyPadding ? 'p-4' : ''}`}
        style={bodyMaxHeight ? { maxHeight: bodyMaxHeight, overflowY: 'auto' } : {}}
      >
        {children}
      </div>
      {footer && <div className="dark:border-boxdark2 border-t border-stroke p-4">{footer}</div>}
    </div>
  );
}

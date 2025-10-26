'use client';
import { type PropsWithChildren, useState } from 'react';
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs';
import { ConfigProvider, notification } from 'antd';
import { Locale } from 'antd/lib/locale';
import { useServerInsertedHTML } from 'next/navigation';

import { lightTheme } from '@/config/theme';

notification.config({
  closable: true,
  duration: 8,
  showProgress: true,
});

export const AntProvider = ({ children, locale }: PropsWithChildren<{ locale?: Locale }>) => {
  const [cache] = useState(() => createCache());
  useServerInsertedHTML(() => <style dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }} />);

  return (
    <StyleProvider cache={cache}>
      <ConfigProvider prefixCls="sp" theme={lightTheme} locale={locale}>
        {children}
      </ConfigProvider>
    </StyleProvider>
  );
};

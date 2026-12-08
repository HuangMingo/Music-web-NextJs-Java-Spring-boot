import '../src/index.css';
import '../src/App.css';
import '../src/assets/css/base.css';
import '../src/assets/css/grid.css';
import '../src/assets/css/main.css';
import '../src/assets/css/responsive.css';
import type { ReactNode } from 'react';
import ClientApp from './client-app';

export const metadata = {
  title: 'Nhạc cá nhân | Xem bài hát, album, MV đang hot nhất hiện tại',
  icons: { icon: '/assets/img/logos/main-logo1.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="vi"><head>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.5.0/font/bootstrap-icons.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700&family=Dancing+Script:wght@400..700&display=swap" rel="stylesheet" />
  </head><body><ClientApp>{children}</ClientApp></body></html>;
}

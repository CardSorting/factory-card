import { FC, ReactNode } from 'react';

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>PlayMoreTCG Headless API</title>
        <meta name="description" content="PlayMoreTCG Headless API Service" />
      </head>
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;

import './globals.css';

export const metadata = {
  title: 'Malay Study App',
  description: 'Story-led GK and English learning for RMS and AISSEE Class VI.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

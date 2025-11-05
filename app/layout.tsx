export const metadata = {
  title: "AI in Medicine ? Research Slideshow",
  description: "Interactive slideshow covering applications, risks, and future of AI in healthcare",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}

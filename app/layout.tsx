import type { ReactNode } from "react";

export const metadata = {
  title: "Para Beca - Um livro escrito com amor",
  description: "Um presente especial minha princes",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

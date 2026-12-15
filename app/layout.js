import { styles } from "./styles";

export const metadata = { title: "Em construção | Curso.dev IA" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <style>{styles}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}

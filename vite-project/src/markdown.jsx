import ReactMarkdown from 'react-markdown';

export default function Markdown() {
  const markdown = `
  # Recette
  **Ingrédients :**
  - Pâtes
  - Sauce tomate
  - Basilic
  `;

  return (
    <div>
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}

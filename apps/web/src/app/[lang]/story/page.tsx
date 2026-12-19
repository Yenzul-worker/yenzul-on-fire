import { notFound } from "next/navigation";
import { hasLocale } from "../dictionaries";

export default async function StoryPage({
  params,
}: PageProps<"/[lang]/story">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { default: Story } = await import(`@/content/story/${lang}.mdx`);

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Story />
    </main>
  );
}
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import GlowBackground from "@/components/ui/GlowBackground";
import CTA from "@/components/home/CTA";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative pt-40 pb-16 grid-bg">
        <GlowBackground />
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={15} /> Back to Blog
          </Link>
          <span className="eyebrow">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-5 text-sm text-white/40">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="max-w-3xl">
          <div className="relative h-72 sm:h-96 rounded-xl2 overflow-hidden glass-card mb-12">
            <Image src={post.image} alt={post.title} fill className="object-cover" priority />
          </div>
          <div className="space-y-6">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-white/65 leading-relaxed text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}

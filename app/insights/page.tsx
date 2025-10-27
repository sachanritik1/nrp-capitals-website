'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const Insights = () => {
  const [email, setEmail] = useState('');

  const articles = [
    {
      slug: 'understanding-sip-power',
      title: 'Understanding the Power of Systematic Investment Plans',
      excerpt:
        'Learn how SIPs help you build wealth through disciplined, regular investing regardless of market conditions.',
      author: 'Vikram Singh',
      date: '2024-10-15',
      readTime: '5 min read',
      category: 'Education',
      image:
        'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=400&fit=crop',
    },
    {
      slug: 'goal-based-investing-101',
      title: 'Goal-Based Investing 101: Aligning Money with Life Goals',
      excerpt:
        'Discover how goal-based investing helps you stay focused on what truly matters in your financial journey.',
      author: 'Neha Kapoor',
      date: '2024-10-08',
      readTime: '7 min read',
      category: 'Goal Planning',
      image:
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop',
    },
    {
      slug: 'navigating-market-volatility',
      title: 'Navigating Market Volatility: A Long-Term Perspective',
      excerpt:
        'Market ups and downs are normal. Learn how to stay calm and focused on your long-term objectives.',
      author: 'Rajesh Patel',
      date: '2024-09-30',
      readTime: '6 min read',
      category: 'Market Insights',
      image:
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop',
    },
    {
      slug: 'retirement-planning-essentials',
      title: 'Retirement Planning Essentials for Indian Families',
      excerpt:
        'Key considerations for building a retirement corpus that supports your desired lifestyle.',
      author: 'Vikram Singh',
      date: '2024-09-22',
      readTime: '8 min read',
      category: 'Goal Planning',
      image:
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop',
    },
  ];

  const categories = ['All', 'Market Insights', 'Goal Planning', 'Education'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <div id="insights">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6 text-center">
          <h1 className="heading-xl">Insights & Education</h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl">
            Educational resources to help you make informed financial decisions
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-background border-border border-b py-8">
        <div className="section-container">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? 'default' : 'outline'
                  }
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? 'bg-accent text-accent-foreground'
                      : ''
                  }
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform" />
              <Input placeholder="Search articles..." className="pl-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <Link
                key={index}
                // href={'/insights/' + `${article.slug}`}
                href="/insights"
                className="group feature-card overflow-hidden p-0"
              >
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={800}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <Badge className="bg-accent/10 text-accent border-accent/20 mb-3">
                    {article.category}
                  </Badge>
                  <h3 className="text-primary group-hover:text-accent mb-3 font-serif text-xl font-semibold transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="text-muted-foreground flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                  <div className="text-muted-foreground mt-2 flex items-center gap-1 text-sm">
                    <Calendar className="h-4 w-4" />
                    {new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container max-w-3xl text-center">
          <h2 className="heading-lg mb-4">Stay Informed</h2>
          <p className="text-primary-foreground/90 mb-8 text-xl">
            Subscribe to our newsletter for monthly insights and educational
            content
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row"
          >
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 flex-1"
            />
            <Button type="submit" className="btn-hero whitespace-nowrap">
              Subscribe
            </Button>
          </form>

          <p className="text-primary-foreground/70 mt-4 text-sm">
            No spam, unsubscribe anytime. Read our{' '}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-background py-8">
        <div className="section-container">
          <div className="disclaimer mx-auto max-w-4xl">
            All articles are for educational purposes only and do not constitute
            investment advice. Market conditions and regulations are subject to
            change. Please read all scheme-related documents carefully before
            making any investment decisions.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Insights;

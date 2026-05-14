/**
 * @file app/about/page.tsx
 * @description About page for Lumina Blog.
 */

import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { authors } from '@/data/posts';
import Image from 'next/image';
import { Sparkles, Target, Zap, Users } from 'lucide-react';

export default function AboutPage() {
  const team = Object.values(authors);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="container max-w-7xl mx-auto px-4">
            <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-3 w-3" />
                Our Mission
              </div>
              <h1 className="text-5xl md:text-8xl font-black heading-display leading-[0.85] tracking-tighter text-balance">
                WE ILLUMINATE <br /> THE FUTURE.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Lumina is a community-driven platform dedicated to exploring the intersection of technology, design, and human potential. We believe that clarity is the ultimate luxury in a world of digital noise.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-secondary/10">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 glass-morphism rounded-[2rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold heading-display">Intentionality</h3>
                <p className="text-muted-foreground">Every word, pixel, and interaction is crafted with purpose to ensure maximum impact and minimal distraction.</p>
              </div>
              <div className="p-8 glass-morphism rounded-[2rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold heading-display">Velocity</h3>
                <p className="text-muted-foreground">We focus on the trends that matter, providing deep insights at the speed of the modern web.</p>
              </div>
              <div className="p-8 glass-morphism rounded-[2rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold heading-display">Community</h3>
                <p className="text-muted-foreground">Built by developers for developers. We thrive on the collective intelligence of our global contributors.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-black heading-display tracking-tighter">MEET THE ARCHITECTS</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">The minds behind the curtain, shaping the narrative of tomorrow.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {team.map((member) => (
                <div key={member.id} className="flex flex-col items-center text-center space-y-6">
                  <div className="relative w-48 h-48 rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/20 rotate-3 transition-transform hover:rotate-0">
                    <Image 
                      src={member.avatar} 
                      alt={member.name} 
                      fill 
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold heading-display">{member.name}</h4>
                    <p className="text-sm font-bold text-primary uppercase tracking-widest">{member.role}</p>
                    <p className="text-muted-foreground italic max-w-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 container max-w-7xl mx-auto px-4">
          <div className="glass-morphism rounded-[3rem] p-12 md:p-24 text-center space-y-8 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <h2 className="text-4xl md:text-6xl font-black heading-display tracking-tighter">JOIN THE ILLUMINATI.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Be the first to know when we publish new insights. Join our inner circle of creators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="rounded-full px-12 h-14 text-lg shadow-xl shadow-primary/20">Subscribe Now</Button>
              <Button size="lg" variant="outline" className="rounded-full px-12 h-14 text-lg">Contact Us</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

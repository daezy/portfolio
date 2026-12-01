"use client";
import React, { useEffect, useRef } from "react";
import Container from "../../Container";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(h2Ref.current, {
          scrollTrigger: {
            trigger: h2Ref.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: -24,
          duration: 0.55,
          ease: "power4.out",
        });

        const body = [
          statusRef.current,
          p1Ref.current,
          p2Ref.current,
          p3Ref.current,
        ];

        // Single trigger on the section so stagger works as designed
        gsap.from(body, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 20,
          stagger: 0.12,
          duration: 0.55,
          ease: "power3.out",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={sectionRef} id="about">
      <Container>
        <h2 ref={h2Ref} className="font-display font-bold text-h2 text-white mb-3">
          About Me
        </h2>

        {/* Role interests are explicit; employment arrangements stay factual. */}
        <div ref={statusRef} className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/[0.07] px-4 py-2 text-[#4ADE80] font-medium">
            <span
              className="w-2 h-2 rounded-full bg-[#4ADE80]"
              aria-hidden="true"
            />
            Open to Senior &amp; Founding Engineer roles
          </span>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-[#131415] px-4 py-2 text-[#C5C8D3]">
            Lagos, Nigeria &middot; UTC+1
          </span>
        </div>

        <p ref={p1Ref}>
          I build web and mobile applications, backend services, and blockchain
          software. My work covers the screens people use, the APIs behind them,
          and the databases, payments, and integrations that keep the product running.
        </p>
        <p ref={p2Ref}>
          On the frontend, I build customer journeys such as onboarding, checkout,
          order tracking, and wallet interactions, alongside dashboards for managing
          the business behind the app. I work with React and Next.js for the web
          and React Native for mobile.
        </p>
        <p ref={p3Ref}>
          On the backend, I design APIs, structure data, automate background work,
          and connect external services. I&apos;ve built buyer payments and merchant
          payouts, automated trading systems, live streaming features, and tools
          that use AI to analyse survey responses.
        </p>
        <p>
          My blockchain work includes Solana programs, wallet applications,
          private transfers, and trading from shielded balances. It involves both
          the protocol logic and the interfaces people use to interact with it.
        </p>
        <p>
          I work mainly with TypeScript, Node.js, Python, and Rust. Beyond
          implementation, I plan systems, lead developers, review code, deploy
          applications, and resolve problems after launch. I&apos;m comfortable
          taking responsibility for a feature across the whole product, from the
          interface to the services underneath it.
        </p>
      </Container>
    </div>
  );
};

export default About;

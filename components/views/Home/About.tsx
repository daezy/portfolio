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
          At Veilo Layer, I joined a founding team of five engineers on contract to build a Solana
          privacy wallet. I co-designed and implemented Rust/Anchor programs
          and backend services for shielded balances, private username transfers,
          and in-wallet swaps. I also ship features across the web app, mobile
          apps, and Chrome extension.
        </p>
        <p ref={p2Ref}>
          I work full time as Lead Software Engineer &amp; Technical Partner at
          Alpha Developments. I have led 5+ developers across project teams,
          designed systems, reviewed code, and mentored developers. My work
          includes trading automation for 100+ users, live streaming with LiveKit
          for Turbo, EVM app interfaces, and Docker and CI/CD for 3+ backend services.
        </p>
        <p ref={p3Ref}>
          On contract at Areaa Technologies, I built the Express/TypeScript API,
          Next.js website, and admin dashboard, with another developer contributing
          to the backend. I built buyer and merchant pages, order and dispute
          screens, and Paystack integrations for checkout, merchant payments, and
          payouts. The frontend uses TanStack Query and Zustand.
        </p>
        <p>
          I like taking responsibility for a system through its whole life:
          the schema, the API, the interface, the deployment, and the bug report
          that arrives after launch. Over 5+ years, that has taken me from MERN
          applications to trading systems and Solana programs. The common thread
          is staying with the work once people start using it.
        </p>
      </Container>
    </div>
  );
};

export default About;

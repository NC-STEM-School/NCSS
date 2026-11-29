'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

export function CampusParallaxSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add('(min-width: 992px)', () => {
      gsap.fromTo(
        '.campus-parallax-primary',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        '.campus-parallax-secondary',
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="campus" ref={sectionRef} className="home-campus home-snap-section">
      <div className="container campus-mosaic">
        <div className="campus-mosaic__copy">
          <span className="eyebrow">Residential Environment</span>
          <h2>Campus, Labs &amp; Boarding Life</h2>
          <p>
            Students live on campus beside the academic facility throughout their high school years—with
            dedicated dormitories, study halls, specialized science and Fab Labs, two basketball courts,
            a paddle court, and a football field.
          </p>
          <div className="campus-mosaic__actions">
            <Link href="/campus" className="btn btn-primary">
              Tour the Campus <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="campus-mosaic__visuals">
          <figure className="campus-frame campus-frame--main">
            <img
              src={assetPath('/images/Campus/Dormitories 1.jpg')}
              alt="New Cairo STEM School residential dormitories"
              className="campus-parallax-primary"
              loading="lazy"
            />
          </figure>
          <figure className="campus-frame campus-frame--inset">
            <img
              src={assetPath('/images/foundation.jpg')}
              alt="New Cairo STEM School main building"
              className="campus-parallax-secondary"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

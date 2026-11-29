import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { CampusSlider } from '@/components/campus/CampusSlider';
import '@/styles/pages.css';

export const metadata: Metadata = {
  title: 'Campus & Facilities',
  description:
    'Explore the New Cairo STEM School campus, specialized laboratories, dormitories, and athletic facilities.',
};

const OVERVIEW_IMAGES = [
  '/images/Campus/overview 1.jpg',
  '/images/Campus/overview 2.jpg',
  '/images/Campus/overview 3.jpg',
  '/images/Campus/overview 4.jpg',
];

const LAB_IMAGES = [
  '/images/Campus/lab 1.jpg',
  '/images/Campus/lab 2.jpg',
  '/images/Campus/lab 3.jpg',
  '/images/Campus/lab 4.jpg',
];

const DORM_IMAGES = [
  '/images/Campus/Dormitories 1.jpg',
  '/images/Campus/Dormitories 2.jpg',
  '/images/Campus/Dormitories 3.jpg',
  '/images/Campus/Dormitories 4.jpg',
];

export default function CampusPage() {
  return (
    <main>
      <PageHero
        eyebrow="Residential Campus"
        title="Campus & Facilities"
        subtitle="Explore school life, specialized science and fabrication laboratories, and residential dormitories at New Cairo STEM School."
      />

      <section className="page-section">
        <div className="container campus-block">
          <div className="campus-copy">
            <span className="eyebrow">01 · Campus Life</span>
            <h2>Overview</h2>
            <p>
              Life at NCSS is more than classrooms and labs—it is a full residential experience. Students
              live on campus beside the school facility throughout their high school years, creating a
              close-knit community that blends academics, activities, and friendship.
            </p>
          </div>
          <ScrollReveal variant="scrub-mask">
            <CampusSlider images={OVERVIEW_IMAGES} label="Campus overview photo gallery" />
          </ScrollReveal>
        </div>
      </section>

      <section className="page-section page-section--tinted">
        <div className="container campus-block campus-block--reverse">
          <div className="campus-copy">
            <span className="eyebrow">02 · Research Spaces</span>
            <h2>Labs &amp; Facilities</h2>
            <p>
              Students utilize a wide range of specialized laboratories to support hands-on learning,
              including:
            </p>
            <ul>
              <li>Physics, Chemistry, Biology, and Geology labs.</li>
              <li>A Language Lab to enhance communication skills.</li>
              <li>
                A fully equipped Fabrication Lab (Fab Lab) and Robotics Lab for innovation, engineering,
                and design projects.
              </li>
            </ul>
          </div>
          <ScrollReveal variant="scrub-mask">
            <CampusSlider images={LAB_IMAGES} label="NCSS laboratories photo gallery" />
          </ScrollReveal>
        </div>
      </section>

      <section className="page-section">
        <div className="container campus-block">
          <div className="campus-copy">
            <span className="eyebrow">03 · Residential Living</span>
            <h2>Dormitories &amp; Athletics</h2>
            <p>
              Students live on campus in dormitories with dedicated study halls, creating a focused and
              collaborative community. Beyond academics, student life is enriched by sports facilities,
              including two basketball courts, a paddle court, and a football field.
            </p>
          </div>
          <ScrollReveal variant="scrub-mask">
            <CampusSlider images={DORM_IMAGES} label="NCSS dormitories photo gallery" />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

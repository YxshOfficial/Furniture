import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import SectionHeader from '@/components/Common/SectionHeader';
import CategoryGrid from '@/components/Common/CategoryGrid';
import WhyChooseUs from '@/components/Common/WhyChooseUs';

export default function Categories() {
  return (
    <PageWrapper>
      <Seo title="Categories" description="Explore furniture by room and category at Artisan Home." />
      <section className="container-px py-16">
        <SectionHeader
          eyebrow="Collections"
          title="Shop by Category"
          desc="From statement sofas to space-saving storage — explore curated collections for every room."
        />
        <CategoryGrid />
      </section>
      <WhyChooseUs />
    </PageWrapper>
  );
}

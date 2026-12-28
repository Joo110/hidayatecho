import { Hero } from '@/components/sections/Hero';
import { HomeCapabilities, HomeEngineering, HomeNetworks } from '@/components/sections/HomeCapabilities';
import { HomeInventions, HomeResearch } from '@/components/sections/HomeInnovation';
import { HomeIntro } from '@/components/sections/HomeIntro';
import { HomeProducts, HomeTraining } from '@/components/sections/HomeOffer';
import { HomeContact, HomeIndustries, HomeNews, HomePartners, HomeProjects, HomeWhyUs } from '@/components/sections/HomeWork';
import { useLanguage } from '@/hooks/useLanguage';
import { organizationJsonLd, useSeo } from '@/hooks/useSeo';

export default function HomePage() {
  const { t, tr, lang } = useLanguage();
  useSeo({ title: t.home.seo.title, description: t.home.seo.description, jsonLd: organizationJsonLd(lang, tr) });

  return (
    <>
      <Hero />
      <HomeIntro />
      <HomeCapabilities />
      <HomeEngineering />
      <HomeNetworks />
      <HomeResearch />
      <HomeInventions />
      <HomeProducts />
      <HomeProjects />
      <HomeTraining />
      <HomeIndustries />
      <HomePartners />
      <HomeWhyUs />
      <HomeNews />
      <HomeContact />
    </>
  );
}

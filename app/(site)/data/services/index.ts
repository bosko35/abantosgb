export type CTA = { label: string; href: string };
export type ServicePageData = {
  slug: string;
  title: string;
  hero?: {
    subtitle?: string;
    tagline?: string;
    primaryCta?: CTA;
    secondaryCta?: CTA;
  };
  highlights?: { label: string; value: string }[];
  toc?: string[];
  scope?: { intro?: string; bullets?: string[] };
  process?: { step: number; title: string; desc: string }[];
  deliverables?: string[];
  sectors?: string[];
  faq?: { q: string; a: string }[];
  gallery?: { label: string; file: string }[];
  related?: { title: string; href: string }[];
  cta?: { banner?: string; primary?: CTA; secondary?: CTA };
  seo?: { title: string; description: string; keywords?: string[] };
};

import { mobil, kontrol, ortam, acil } from "./saha-hizmetleri";
import riskAnaliziBolu from "./risk-analizi-bolu";
import isGuvenligiBolu from "./is-guvenligi-bolu";
import isgEgitimleriBolu from "./isg-egitimleri-bolu";
import isyeriHekimligiBolu from "./isyeri-hekimligi-bolu";
import cozumOrtagiHizmetleri from "./cozum-ortagi-hizmetleri";
import boluOsgb from "./bolu-abant-osgb";
import geredeOsgb from "./abant-osgb-gerede";
import mudurnuOsgb from "./abant-osgb-mudurnu";
import mengenOsgb from "./abant-osgb-mengen";
import goynukOsgb from "./abant-osgb-goynuk";
import yenicagaOsgb from "./abant-osgb-yenicaga";
import deriKimya from "./deri-ve-kimya-sektorunde-isg";

export const servicesBySlug: Record<string, ServicePageData> = {
  [riskAnaliziBolu.slug]: riskAnaliziBolu,
  [isGuvenligiBolu.slug]: isGuvenligiBolu,
  [isgEgitimleriBolu.slug]: isgEgitimleriBolu,
  [isyeriHekimligiBolu.slug]: isyeriHekimligiBolu,
  [cozumOrtagiHizmetleri.slug]: cozumOrtagiHizmetleri,
  [boluOsgb.slug]: boluOsgb,
  [geredeOsgb.slug]: geredeOsgb,
  [mudurnuOsgb.slug]: mudurnuOsgb,
  [mengenOsgb.slug]: mengenOsgb,
  [goynukOsgb.slug]: goynukOsgb,
  [yenicagaOsgb.slug]: yenicagaOsgb,
  [deriKimya.slug]: deriKimya,
  [mobil.slug]: mobil,
  [kontrol.slug]: kontrol,
  [ortam.slug]: ortam,
  [acil.slug]: acil,

};

export const allServices: ServicePageData[] = Object.values(servicesBySlug);

export type { ServicePageData as ServicePageDataType };

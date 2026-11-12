import { siteConfig } from '@/config/site';
import { IMAGES } from '@/constants/images';

export const trustData = [
  { id: '1', title: 'trust.design', icon: 'sparkles' },
  { id: '2', title: 'trust.warranty', icon: 'shield-check' },
  { id: '3', title: 'trust.support', icon: 'headphones' },
  { id: '4', title: 'trust.performance', icon: 'activity' },
];

export const productEcosystemData = [
  {
    id: '1',
    title: 'eco.vacuum.title',
    description: 'eco.vacuum.desc',
    colSpan: 2,
    rowSpan: 2,
    imageSrcs: IMAGES.ecosystem.vacuum,
    slug: 'free-a9-pro',
  },
  {
    id: '2',
    title: 'eco.waterFlosser.title',
    description: 'eco.waterFlosser.desc',
    colSpan: 1,
    rowSpan: 1,
    imageSrcs: IMAGES.ecosystem.waterFlosser,
    slug: 'sonic-f4',
  },
  {
    id: '3',
    title: 'eco.fan.title',
    description: 'eco.fan.desc',
    colSpan: 1,
    rowSpan: 1,
    imageSrcs: IMAGES.ecosystem.fan,
    slug: 'flow-c6-pro',
  },
  {
    id: '4',
    title: 'eco.steamCleaner.title',
    description: 'eco.steamCleaner.desc',
    colSpan: 2,
    rowSpan: 1,
    imageSrcs: IMAGES.ecosystem.steamCleaner,
    slug: 'vortex-x5',
  },
  {
    id: '5',
    title: 'eco.lamp.title',
    description: 'eco.lamp.desc',
    colSpan: 1,
    rowSpan: 1,
    imageSrcs: IMAGES.ecosystem.lamp,
    slug: 'solar-e7',
  },
];

export const featuredFeatures = [
  {
    id: '1',
    title: 'featured.f1.title',
    description: 'featured.f1.desc',
    imageSrc: IMAGES.featuredScroll[0],
  },
  {
    id: '2',
    title: 'featured.f2.title',
    description: 'featured.f2.desc',
    imageSrc: IMAGES.featuredScroll[1],
  },
  {
    id: '3',
    title: 'featured.f3.title',
    description: 'featured.f3.desc',
    imageSrc: IMAGES.featuredScroll[2],
  },
];

export const technologyData = [
  { id: '1', title: 'techSection.t1' },
  { id: '2', title: 'techSection.t2' },
  { id: '3', title: 'techSection.t3' },
  { id: '4', title: 'techSection.t4' },
];

export const supportData = [
  {
    id: '1',
    title: 'supportSection.s1.title',
    description: 'supportSection.s1.desc',
    link: siteConfig.warrantyActivationUrl,
  },
  {
    id: '2',
    title: 'supportSection.s2.title',
    description: 'supportSection.s2.desc',
    link: siteConfig.warrantyLookupUrl,
  },
  {
    id: '3',
    title: 'supportSection.s3.title',
    description: 'supportSection.s3.desc',
    link: siteConfig.warrantyLookupUrl,
  },
];


import contentPage from "../schemas/documents/content-page";
import author from "../schemas/documents/author";
import contentPageContentBuilder from "../schemas/builders/content-page-content-builder";

import contentPortableText from "../schemas/blocks/content-portable-text";
import faq from "../schemas/blocks/faq-section";
import testimonials from "../schemas/blocks/testimonial-section";
import contentHeader from "../schemas/blocks/content-page-header";
import cta from "../schemas/blocks/cta-section";
import childPages from "../schemas/blocks/child-page-listing";
import sidebarContent from "../schemas/blocks/sidebar-content";

import portableText from "../schemas/objects/shared/portable-text";
import seoMetadata from "../schemas/objects/shared/seo-metadata";
import { blogBodyContent } from "../schemas/objects/shared/blog-body-content";
import testimonialQuote from "../schemas/objects/components/testimonial-quote";
import faqItem from "../schemas/objects/items/faq-item";

export const schemaTypes = [
  contentPageContentBuilder,

  contentPortableText,
  faq,
  testimonials,
  contentHeader,
  cta,
  childPages,
  sidebarContent,

  contentPage,
  author,

  portableText,
  seoMetadata,
  blogBodyContent,

  faqItem,
  testimonialQuote,
];


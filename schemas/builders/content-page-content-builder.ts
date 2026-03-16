import { defineType, defineArrayMember } from "sanity";

export default defineType({
  name: "contentPageContentBuilder",
  title: "Content Page Content",
  type: "array",
  description: "Main content blocks for the content page",
  of: [
    defineArrayMember({
      type: "contentHeader",
      title: "Page Header",
    }),
    defineArrayMember({
      type: "contentPortableText",
      title: "Portable Text",
    }),
    defineArrayMember({
      type: "faq",
      title: "FAQ Section",
    }),
    defineArrayMember({
      type: "cta",
      title: "CTA Section",
    }),
    defineArrayMember({
      type: "testimonials",
      title: "Testimonials Section",
    }),
    defineArrayMember({
      type: "childPages",
      title: "Child Pages Listing",
    }),
    defineArrayMember({
      type: "sidebarContent",
      title: "Sidebar + Content",
    }),
  ],
});


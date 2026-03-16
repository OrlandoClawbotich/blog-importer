import { defineType, defineField } from "sanity";

export default defineType({
  name: "sidebarContent",
  title: "Sidebar + Content",
  type: "object",
  fields: [
    defineField({
      name: "sidebarTitle",
      title: "Sidebar title",
      type: "string",
    }),
    defineField({
      name: "sidebarBody",
      title: "Sidebar body",
      type: "portableText",
    }),
    defineField({
      name: "mainContent",
      title: "Main content blocks",
      type: "array",
      of: [
        { type: "contentPortableText", title: "Portable Text" },
        { type: "faq", title: "FAQ Section" },
        { type: "cta", title: "CTA Section" },
        { type: "testimonials", title: "Testimonials Section" },
        { type: "childPages", title: "Child Pages Listing" },
      ],
    }),
    defineField({
      name: "hideAuthor",
      title: "Hide Author",
      type: "boolean",
      initialValue: false,
    }),
  ],
});


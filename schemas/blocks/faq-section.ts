import { defineType, defineField } from "sanity";

export default defineType({
  name: "faq",
  title: "FAQ",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
    }),
    defineField({
      name: "items",
      title: "Questions & Answers",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
  ],
});


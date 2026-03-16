import { defineType, defineField } from "sanity";

export default defineType({
  name: "faqItem",
  title: "FAQ Question & Answer",
  type: "object",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "portableText",
    }),
  ],
});


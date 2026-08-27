import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'portfolioItem',
  title: 'Портфоліо',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва роботи',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'Image',
      title: 'Фото',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'Video',
      title: 'Відео (MP4)',
      type: 'file',
      options: {
        accept: 'video/*'
      }
    }),
    defineField({
      name: 'category',
      title: 'Категорія',
      type: 'string',
      options: {
        list: [
          { title: 'Portret', value: 'portrait' },
          { title: 'Ślub', value: 'wedding' },
          { title: 'Reportaż', value: 'reportage' },
          { title: 'Moda / Fashion', value: 'fashion' },
          { title: 'Komercyjne', value: 'commercial' }
        ],
      }
    })
  ]
});
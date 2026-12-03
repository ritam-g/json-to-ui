export const SAMPLE_JSON_OBJECT = {
  message:
    'Lower high pH by adding acid, increasing water exchange, using CO₂, and monitoring alkalinity.',
  ui: [
    {
      type: 'section',
      title: 'Summary',
      components: [
        {
          type: 'text',
          title: 'Summary',
          content:
            'Your latest pH readings are 8.34 in P-3 (13th Oct 2026) and 8.24 in P-1 (2nd Oct 2026), both above the target 7.8-8.2 range.',
        },
      ],
    },
    {
      type: 'section',
      title: 'Expert Review',
      components: [
        {
          type: 'card',
          title: 'Pond Analysis',
          layout: 'grid',
          columns: 1,
          status: 'warning',
          content: [
            {
              type: 'field',
              label: 'Classification',
              value: 'Concerning',
            },
            {
              type: 'text',
              title: 'Key Insights, Patterns & Trends',
            },
            {
              type: 'list',
              style: 'bullet',
              items: ['pH is above the target range in P-3 and P-1.'],
            },
          ],
        },
      ],
    },
    {
      type: 'section',
      title: 'What do you want me to do?',
      components: [
        {
          type: 'chips',
          items: ['Show pH trend'],
        },
      ],
    },
  ],
  data: {},
};

export const SAMPLE_JSON_STRING = JSON.stringify(SAMPLE_JSON_OBJECT, null, 2);

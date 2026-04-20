import { Rule } from 'sanity'

const verdictSchema = {
  name: 'verdict',
  title: 'Verdict',
  type: 'document',
  fields: [
    {
      name: 'critic',
      title: 'Critic',
      type: 'string',
      description: 'The person or entity giving the verdict',
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'The role of the critic',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'text',
      description: 'The actual verdict or review',
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      description: 'A rating out of 5',
      validation: (rule: Rule) => rule.min(0).max(5),
    },
    {
      name: 'project',
      title: 'Project',
      type: 'reference',
      to: [{type: 'project'}],
      description: 'The project this verdict is about (optional)',
    },
  ],
}

export default verdictSchema

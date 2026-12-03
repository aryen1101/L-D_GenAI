import { tool } from 'langchain';
import { z } from 'zod';

const universityInformation = [
  { topic: 'attendance', information: 'Students must maintain a minimum attendance of 75%.' },
  { topic: 'examination', information: 'End-term examinations begin on December 15.' },
  { topic: 'fees', information: 'The semester fee payment deadline is December 5.' },
  { topic: 'library', information: 'The library is open from 8 AM to 10 PM.' },
  { topic: 'assignments', information: 'Late submissions carry a penalty of 10% per day.' },
  { topic: 'scholarship', information: 'Students with a CGPA above 9 are eligible to apply for a merit scholarship.' },
];

export const getUniversityInformation = tool(({ topic }) => {
  const match = universityInformation.find((item) => item.topic === topic.trim().toLowerCase());
  console.log(`get_university_information: ${match ? `${match.topic} (found)` : 'unknown topic (not found)'}`);
  return match?.information ?? 'University information is unavailable for this topic.';
}, {
  name: 'get_university_information',
  description: 'Look up one fictional university policy. For multiple topics, call once per topic.',
  schema: z.object({
    topic: z.string().trim().min(1).describe('One topic: attendance, examination, fees, library, assignments, scholarship, or the requested topic if not listed.'),
  }),
});

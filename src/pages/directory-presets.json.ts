import type { APIRoute } from 'astro';
import { directoryPresets } from '../data/directoryPresets';

// Full homepage exam-directory list, served as one cacheable file instead of being
// inlined in the homepage HTML. ExamDirectory.astro fetches it on first interaction.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(directoryPresets), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

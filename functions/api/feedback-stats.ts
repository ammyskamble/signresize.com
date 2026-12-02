import type { FeedbackContext } from '../../server/feedback';

export const onRequest = async (context: FeedbackContext) => {
  if (context.request.method !== 'GET') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405, headers: { Allow: 'GET' } });
  }
  if (!context.env.FEEDBACK_DB) {
    return Response.json({ error: 'Stats unavailable.' }, { status: 503 });
  }
  try {
    const row = await context.env.FEEDBACK_DB.prepare(
      `SELECT
        COALESCE(SUM(rating = 'good'), 0) AS good,
        COALESCE(SUM(rating = 'okay'), 0) AS okay,
        COALESCE(SUM(rating = 'difficult'), 0) AS difficult
      FROM feedback
      WHERE rating IN ('good', 'okay', 'difficult')`
    ).first<{ good: number; okay: number; difficult: number }>();

    const good = Number(row?.good || 0);
    const okay = Number(row?.okay || 0);
    const difficult = Number(row?.difficult || 0);
    const rated = good + okay + difficult;
    const pct = (n: number) => (rated > 0 ? Math.round((n / rated) * 100) : 0);

    return Response.json(
      {
        rated,
        good,
        okay,
        difficult,
        goodPct: pct(good),
        okayPct: pct(okay),
        difficultPct: pct(difficult),
        positivePct: pct(good + okay),
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, max-age=300, s-maxage=300',
          'X-Content-Type-Options': 'nosniff',
        },
      }
    );
  } catch {
    return Response.json({ error: 'Could not load stats.' }, { status: 500 });
  }
};

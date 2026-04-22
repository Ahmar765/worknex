/**
 * Live match scorecard spacing (aligns with landscape score bar).
 * Import these wherever you build the IND/AUS + striker / non-striker + ball strip row.
 */
export const SCORECARD_COLUMN_GAP = 26; // same as striker | bowler gap
/** Extra space between non-striker block and over-ball strip (total = COLUMN_GAP + EXTRA). */
export const SCORECARD_NONSTRIKER_TO_BALL_STRIP_EXTRA = 12;
export const scorecardBallStripMarginLeft =
  SCORECARD_COLUMN_GAP + SCORECARD_NONSTRIKER_TO_BALL_STRIP_EXTRA;

/** Fixed width so striker runs and non-striker runs line up on the same vertical edge. */
export const SCORECARD_RUNS_COLUMN_WIDTH = 80;

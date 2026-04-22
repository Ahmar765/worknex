import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  SCORECARD_COLUMN_GAP,
  scorecardBallStripMarginLeft,
  SCORECARD_RUNS_COLUMN_WIDTH,
} from '../constants/scorecardLiveLayout';

const BOTTOM_SPACER_WIDTH = scorecardBallStripMarginLeft;

/**
 * Reference layout for the live score bar (fixes common RN flex issues):
 *
 * 1) Striker: name + * stay grouped; runs sit in a fixed-width column so they do not
 *    float to the far right (avoid flex:1 on the whole name+* group).
 * 2) Non-striker: same runs column width so scores align vertically with striker.
 * 3) Ball strip: marginLeft uses COLUMN_GAP + extra so spacing matches the top row gap.
 *
 * Wire your real data / fonts / icons into this structure, or copy the styles into
 * your `scorecard-landscape-live` file.
 */
export default function MatchScorecardBar({
  teamLeft = 'IND',
  teamRight = 'AUS',
  strikerName = 'R Sharma',
  strikerRuns = '78',
  strikerBalls = '52',
  nonStrikerName = 'V Kohli',
  nonStrikerRuns = '45',
  nonStrikerBalls = '38',
  scoreLine = '156-4',
  overs = '(19.2)',
  ballStripPlaceholder = '4 · Wd · 6',
}) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftTop}>
          <Text style={styles.badge}>{teamLeft}</Text>
          <View style={styles.strikerRow}>
            <View style={styles.strikerNameGroup}>
              <Text numberOfLines={1} style={styles.strikerName}>
                {strikerName}
              </Text>
              <Text style={styles.star}> *</Text>
            </View>
            <Text style={styles.runsCell}>
              {strikerRuns} ({strikerBalls})
            </Text>
          </View>
        </View>
        <View style={[styles.gap, { width: SCORECARD_COLUMN_GAP }]} />
        <View style={styles.rightTop}>
          <Text numberOfLines={1} style={styles.bowler}>
            P Cummins
          </Text>
          <Text style={styles.badge}>{teamRight}</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.leftBottom}>
          <View style={styles.pillWrap}>
            <View style={styles.pill}>
              <Text style={styles.pillStrong}>{scoreLine}</Text>
              <Text style={styles.pillSoft}> {overs}</Text>
            </View>
          </View>
          <View style={styles.nonStrikerRow}>
            <Text numberOfLines={1} style={styles.nonStrikerName}>
              {nonStrikerName}
            </Text>
            <Text style={styles.runsCell}>
              {nonStrikerRuns} ({nonStrikerBalls})
            </Text>
          </View>
        </View>
        <View style={[styles.gap, { width: BOTTOM_SPACER_WIDTH }]} />
        <View style={styles.ballStrip}>
          <Text numberOfLines={1} style={styles.ballStripText}>
            {ballStripPlaceholder}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1d24',
    borderRadius: 8,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 30,
    paddingHorizontal: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 20,
    paddingHorizontal: 4,
    paddingBottom: 2,
  },
  gap: {
    width: SCORECARD_COLUMN_GAP,
  },
  leftTop: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  rightTop: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 0,
  },
  badge: {
    color: '#fff',
    fontWeight: '700',
    marginHorizontal: 4,
  },
  strikerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  /** Name + * stay together; no flex:1 here (prevents huge gap before runs). */
  strikerNameGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    minWidth: 0,
  },
  strikerName: {
    color: '#fff',
    fontWeight: '600',
    flexShrink: 1,
  },
  star: { color: '#fff', fontWeight: '600' },
  /** Same width top & bottom so scores line up vertically. */
  runsCell: {
    width: SCORECARD_RUNS_COLUMN_WIDTH,
    textAlign: 'right',
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
  },
  bowler: {
    color: '#fff',
    marginRight: 6,
    maxWidth: '45%',
  },
  leftBottom: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  pillWrap: { marginRight: 6 },
  pill: {
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    flexDirection: 'row',
  },
  pillStrong: { color: '#111', fontWeight: '700' },
  pillSoft: { color: '#333' },
  nonStrikerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  nonStrikerName: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    color: '#aaa',
    marginRight: 6,
  },
  ballStrip: {
    minWidth: 120,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  ballStripText: { color: '#ccc', fontSize: 11 },
});

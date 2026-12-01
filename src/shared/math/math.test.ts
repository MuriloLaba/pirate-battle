import { describe, expect, it } from 'vitest';

import {
  angleDelta,
  degreesToRadians,
  headingRight,
  headingToVector,
  turnToward,
  vectorToHeading,
  wrapAngle,
} from './heading';
import { closestPointOnSegment, segmentCircleEntry, segmentRectEntry } from './segment';
import { clampLength, distance, normalize, vec2 } from './vec2';

const EPSILON = 1e-9;

describe('heading convention', () => {
  it('points up at 0 and right at +90 degrees', () => {
    const up = headingToVector(0);
    const right = headingToVector(degreesToRadians(90));

    expect(up.x).toBeCloseTo(0);
    expect(up.y).toBeCloseTo(-1);
    expect(right.x).toBeCloseTo(1);
    expect(right.y).toBeCloseTo(0);
  });

  it('gives the starboard side as a quarter turn clockwise', () => {
    const starboard = headingRight(0);
    expect(starboard.x).toBeCloseTo(1);
    expect(starboard.y).toBeCloseTo(0);
  });

  it('round-trips between heading and vector', () => {
    for (const degrees of [-170, -90, -10, 0, 45, 90, 179]) {
      const heading = degreesToRadians(degrees);
      expect(vectorToHeading(headingToVector(heading))).toBeCloseTo(heading);
    }
  });
});

describe('angles', () => {
  it('wraps into (-π, π]', () => {
    expect(wrapAngle(3 * Math.PI)).toBeCloseTo(Math.PI);
    expect(wrapAngle(-Math.PI)).toBeCloseTo(Math.PI);
    expect(wrapAngle((-3 * Math.PI) / 2)).toBeCloseTo(Math.PI / 2);
  });

  it('measures the shortest signed rotation', () => {
    expect(angleDelta(degreesToRadians(170), degreesToRadians(-170))).toBeCloseTo(
      degreesToRadians(20),
    );
    expect(angleDelta(0, degreesToRadians(-30))).toBeCloseTo(degreesToRadians(-30));
  });

  it('turns toward a target without overshooting', () => {
    expect(turnToward(0, 1, 0.25)).toBeCloseTo(0.25);
    expect(turnToward(0, 0.1, 0.25)).toBeCloseTo(0.1);
    expect(turnToward(0, -1, 0.25)).toBeCloseTo(-0.25);
  });
});

describe('vectors', () => {
  it('normalizes and keeps zero at zero', () => {
    expect(distance(normalize(vec2(3, 4)), vec2(0.6, 0.8))).toBeLessThan(EPSILON);
    expect(normalize(vec2(0, 0))).toEqual({ x: 0, y: 0 });
  });

  it('clamps length while keeping direction', () => {
    expect(distance(clampLength(vec2(30, 40), 5), vec2(3, 4))).toBeLessThan(EPSILON);
    expect(clampLength(vec2(1, 1), 5)).toEqual({ x: 1, y: 1 });
  });
});

describe('segments', () => {
  it('finds the closest point on a segment', () => {
    expect(closestPointOnSegment(vec2(0, 0), vec2(10, 0), vec2(5, 3))).toEqual({ x: 5, y: 0 });
    expect(closestPointOnSegment(vec2(0, 0), vec2(10, 0), vec2(-4, 1))).toEqual({ x: 0, y: 0 });
  });

  it('finds where a moving point first touches a circle', () => {
    expect(segmentCircleEntry(vec2(0, 0), vec2(20, 0), vec2(10, 0), 2)).toBeCloseTo(0.4);
    expect(segmentCircleEntry(vec2(0, 5), vec2(20, 5), vec2(10, 0), 2)).toBeNull();
    expect(segmentCircleEntry(vec2(10, 0), vec2(20, 0), vec2(10, 0), 2)).toBe(0);
    expect(segmentCircleEntry(vec2(0, 0), vec2(5, 0), vec2(10, 0), 2)).toBeNull();
  });

  it('catches a fast segment crossing a thin rectangle (no tunnelling)', () => {
    const wall = { x: 50, y: -10, width: 2, height: 20 };
    expect(segmentRectEntry(vec2(0, 0), vec2(100, 0), wall)).toBeCloseTo(0.5);
    expect(segmentRectEntry(vec2(0, 30), vec2(100, 30), wall)).toBeNull();
    expect(segmentRectEntry(vec2(51, 0), vec2(100, 0), wall)).toBe(0);
  });
});

// What happens when a match ends (SC-04, SC-11, DA-09): its record is built once, kept as the last
// result and put in the outbox before any request. Abandoned matches never call this (SC-10).
import type { MatchRecord } from '../../contracts/match-record';
import { buildMatchRecord, type BuildMatchRecordOptions } from './build-match-record';
import type { LastResultStore } from './last-result';
import type { RecordOutbox } from './record-outbox';

export interface RecordMatchEndOptions extends BuildMatchRecordOptions {
  readonly lastResult: LastResultStore;
  readonly outbox: RecordOutbox;
}

export function recordMatchEnd({
  lastResult,
  outbox,
  ...match
}: RecordMatchEndOptions): MatchRecord {
  const record = buildMatchRecord(match);
  lastResult.save(record);
  outbox.add(record);
  return record;
}

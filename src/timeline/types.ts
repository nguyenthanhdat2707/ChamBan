// Data model for the "life journey" map (PLAN1.md). Pure data types — no UI.
// Every event must point to at least one source claim. Wikipedia is a
// tertiary source: events found only there stay `needs-verification` until a
// primary/secondary source (UNESCO, Cục Di sản, scholarly work) confirms them.

export type TopicKey = 'garment' | 'apsara' | 'pottery' | 'myson' | 'context';

/** Four map stages, read as the visitor's journey (PLAN1 §1.3), not as a culture "maturing". */
export type StageKey = 'sinh-ra' | 'lon-len' | 'hoc-hoi' | 'phat-trien';

export type SourceKind = 'wikipedia-vi' | 'wikipedia-en' | 'official' | 'press' | 'scholarly' | 'image';

export type Source = {
  id: string;
  title: string;
  url: string;
  kind: SourceKind;
  /** tertiary = encyclopedia; secondary = press/scholarly; primary = official record, inscription, dossier. */
  level: 'primary' | 'secondary' | 'tertiary';
  /** Wikipedia oldid or page edit date shown at fetch time, so the claim can be re-checked. */
  revision?: string;
  accessed: string; // ISO date
  note?: string;
};

/** Years use astronomical numbering for BCE (e.g. -100). Centuries are ordinal (10 = thế kỷ X). */
export type DateValue =
  | { kind: 'day'; iso: string }
  | { kind: 'year'; year: number; approx?: boolean }
  | { kind: 'range'; from: number; to: number; approx?: boolean }
  | { kind: 'century'; from: number; to?: number; approx?: boolean }
  | { kind: 'relative'; text: string } // "những năm gần đây", "trước đây"
  | { kind: 'unknown' };

export type Claim = {
  sourceId: string;
  section: string;
  /** Short quote in the source's language. */
  quote: string;
  /** 'paraphrase' when the text restates the source (e.g. carried over from repo notes) rather than copying it. Default: verbatim. */
  quoteType?: 'verbatim' | 'paraphrase';
};

/**
 * documented: the source states it as history.
 * tradition: oral tradition / attribution the source reports (e.g. "theo nghệ nhân truyền miệng").
 * style-date: dating by art style, not by construction record.
 * context: background event; must not be presented as a change to the object itself.
 */
export type EventKind = 'documented' | 'tradition' | 'style-date' | 'context';

export type VerificationStatus =
  | 'needs-verification' // only tertiary sources so far
  | 'cross-checked' // matches a source already used in the repo
  | 'conflict'; // sources disagree — show the disagreement, do not pick silently

export type TimelineEvent = {
  id: string;
  topic: TopicKey;
  stage: StageKey;
  date: DateValue;
  /** Text shown on the map, worded exactly as cautiously as the sources allow. */
  dateLabel: string;
  title: string;
  summary: string;
  kind: EventKind;
  status: VerificationStatus;
  claims: Claim[];
  conflicts?: { sourceId: string; says: string }[];
  place?: string;
  /** What this event must NOT be used to claim. */
  boundary?: string;
};

export type StageFrame = {
  stage: StageKey;
  label: string;
  question: string;
  /** Known evidence gaps for this stage — shown as "chưa biết", never filled by interpretation. */
  gaps: string[];
};

export type TopicTimeline = {
  topic: TopicKey;
  label: string;
  stages: StageFrame[];
  events: TimelineEvent[];
};

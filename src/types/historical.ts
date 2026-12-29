export type SceneId = 'hall' | 'deputies' | 'locations' | 'summit';

export type LightingMode = 'day' | 'night';

export type LocationId = 'manege' | 'tuileries';

export type SourceClassification = 'hugo' | 'historical' | 'reconstruction';

export type PortraitType = 'authentic' | 'reconstruction' | 'unavailable';

export type HistoricalConfidence = 'documented' | 'literary' | 'uncertain';

export type HotspotCategory =
  | 'architecture'
  | 'presidency'
  | 'sculpture'
  | 'symbol'
  | 'gallery'
  | 'space'
  | 'metaphor'
  | 'location';

export type FactionId = 'montagnards' | 'girondins' | 'plain' | 'uncertain';

export interface ScenePoint {
  /** Horizontal percent (0 to 100) within the scene frame */
  x: number;
  /** Vertical percent (0 to 100) within the scene frame */
  y: number;
}

export interface CameraState {
  /** Horizontal pan offset as percent of viewport width */
  panX: number;
  /** Vertical pan offset as percent of viewport height */
  panY: number;
  /** Zoom multiplier (1.0 = overview establishing shot) */
  zoom: number;
}

export interface HistoricalHotspot {
  id: string;
  titleFa: string;
  titleFr: string;
  category: HotspotCategory;
  /** Position in default (day or primary) image */
  position: ScenePoint;
  /** Optional alternate position for nighttime painting perspective */
  nightPosition?: ScenePoint;
  /** Recommended zoom level when focusing on this element */
  focusZoom: number;
  /** Summary explanation */
  summary: string;
  /** Role or significance in the Convention */
  role: string;
  /** Relevant detail drawn from Victor Hugo's Book Three description */
  hugoDescription: string;
  /** Historical verification / clarification note */
  historicalNote: string;
  /** Primary epistemic classification of this element */
  sourceType: SourceClassification;
  /** Secondary note clarifying what is artistic reconstruction vs fact */
  reconstructionNote?: string;
  /** Optional close-up artwork path */
  detailImage?: string;
  detailCaption?: string;
  /** SVG visual detail motif when no dedicated close-up photo is assigned */
  detailMotif?:
    | 'liberty'
    | 'philosophers'
    | 'flags'
    | 'declaration'
    | 'fasces'
    | 'altar'
    | 'benches'
    | 'galleries'
    | 'torches'
    | 'roof'
    | 'entrance'
    | 'committee'
    | 'summit'
    | 'manege'
    | 'tuileries'
    | 'staircase';
}

export interface DeputyRecord {
  id: string;
  nameFa: string;
  nameFr: string;
  faction: FactionId;
  /** Short badge/pin display label inside the hemicycle map */
  shortLabel: string;
  /** Certainty of identity / affiliation from the source text */
  certainty: HistoricalConfidence;
  /** Angular seat placement inside the semicircular hemicycle (0 = far left of president, 180 = far right) */
  angleDeg: number;
  /** Radial bench tier (0 = inner lower bench, 4 = highest outer bench) */
  tier: number;
  roleTitle: string;
  seatingLocation: string;
  /** Local image path when authentic or reconstructed portrait exists */
  portrait?: string;
  /** Optional subtle crop scale to remove engraving paper margin */
  portraitCropScale?: number;
  /** Provenance / museum or archival collection holding documented reference portraits */
  portraitSource: string;
  /** Explicit epistemic classification of the portrait image */
  portraitType: PortraitType;
  /** Concise historical biography (kept free of later plot spoilers) */
  shortBio: string;
  /** Role in debates and Convention sessions described in Book Three */
  roleInConvention: string;
  /** Contextual reference or echo from Victor Hugo's description */
  hugoContext: string;
  /** Archival verification / clarification note */
  historicalNote: string;
  sourceType: SourceClassification;
}

export interface LocationEntry {
  id: LocationId;
  nameFa: string;
  nameFr: string;
  period: string;
  image: string;
  architectureSummary: string;
  historicalRole: string;
  hugoVsHistory: string;
  sourceType: SourceClassification;
  hotspots: HistoricalHotspot[];
}

export interface FactionMeta {
  id: FactionId;
  nameFa: string;
  nameFr: string;
  sideLabel: string;
  color: string;
  accentBg: string;
  description: string;
}

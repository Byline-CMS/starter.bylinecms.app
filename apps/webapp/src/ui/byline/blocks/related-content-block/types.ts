// Format

export const format = ['editorial_related', 'jumbo_card', 'might_also_like', 'see_also'] as const

export type RelatedFormat = (typeof format)[number] | null | undefined

// Base interface for Related Data
export interface RelatedData {
  title: string
  slug: string
  summary: string
  featureImage: Record<string, any>
}

// DocData (no additional properties at present)
export interface DocData extends RelatedData {}

// PageData (no additional properties at present)
export interface PageData extends RelatedData {}

// StoryData (no additional properties at present)
export interface StoryData extends RelatedData {}

// PressReleaseData
export interface PressReleaseData extends RelatedData {
  releaseDate: string
}

// BeneficiaryData
export interface BeneficiaryData extends RelatedData {
  country: {
    id: string
    name: string
    iso: string
  }
}

// Relation base
export interface Relation {
  value: string
  relationTo: string
}

// Doc Relation
export interface DocRelation extends Relation {
  data: DocData
}

// Page Relation
export interface PageRelation extends Relation {
  data: PageData
}

// Story Relation
export interface StoryRelation extends Relation {
  data: StoryData
}

// Page Relation
export interface PageRelation extends Relation {
  data: PageData
}

// PressRelease Relation
export interface PressReleaseRelation extends Relation {
  data: PressReleaseData
}

// Beneficiary Relation
export interface BeneficiaryRelation extends Relation {
  data: BeneficiaryData
}

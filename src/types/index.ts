import { z } from 'zod'

export const PieceCategories = [
    'weddingBandSet',
    'chain',
    'cuffBracelet',
    'pendant',
    'ring',
    'bracelet',
    'earrings',
    'engagementRing'
] as const

export const PieceCategorySchema = z.enum(PieceCategories)

export const PieceSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    availability: z.boolean().or(z.string()),
    category: PieceCategorySchema,
    measure: z.number(),
    measure2: z.number().optional(),
    weight: z.number(),
    caratage: z.string(),
    photos: z.array(z.string())
})

export const PiecesSchemaPagination = z.object({
    pieces: z.array(PieceSchema),
    nextPage: z.number().nullable()
})

export type PieceCategory = z.infer<typeof PieceCategorySchema>
export type Piece = z.infer<typeof PieceSchema>
export type PieceFormData = Pick<Piece, 'name' | 'description' | 'availability' | 'category' | 'measure' | 'measure2' | 'weight' | 'caratage'>
export type PieceFormDataWithFiles = PieceFormData & { photos: FileList }
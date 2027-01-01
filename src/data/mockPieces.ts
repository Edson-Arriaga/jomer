
import type { Piece } from "@/types";

export const mockPieces: Piece[] = [
    {
        _id: "1",
        name: "Classic Gold Ring",
        description: "Elegant yellow gold ring with a timeless design.",
        availability: true,
        category: "Rings",
        measure: 7,
        weight: 3.5,
        caratage: "14K",
        photos: ["/images/mock/ring-1.jpg"]
    },
    {
        _id: "2",
        name: "Diamond Heart Necklace",
        description: "Delicate gold necklace featuring a heart-shaped pendant.",
        availability: true,
        category: "Necklaces",
        measure: 45,
        weight: 5.2,
        caratage: "18K",
        photos: ["/images/mock/necklace-1.jpg"]
    },
    {
        _id: "3",
        name: "Gold Link Bracelet",
        description: "Beautiful gold bracelet with a polished link design.",
        availability: false,
        category: "Bracelets",
        measure: 19,
        weight: 8.4,
        caratage: "14K",
        photos: ["/images/mock/bracelet-1.jpg"]
    },
    {
        _id: "4",
        name: "Classic Pearl Earrings",
        description: "Minimalist gold earrings featuring natural pearls.",
        availability: true,
        category: "Earrings",
        measure: 1,
        weight: 2.1,
        caratage: "18K",
        photos: ["/images/mock/earrings-1.jpg"]
    },
    {
        _id: "5",
        name: "Eternity Gold Ring",
        description: "Beautiful ring featuring sparkling stones around the band.",
        availability: false,
        category: "Rings",
        measure: 6,
        weight: 4.8,
        caratage: "10K",
        photos: ["/images/mock/ring-2.jpg"]
    },
    {
        _id: "6",
        name: "Gold Cuban Chain",
        description: "Classic Cuban link gold chain with a polished finish.",
        availability: true,
        category: "Chains",
        measure: 60,
        weight: 12.5,
        caratage: "14K",
        photos: ["/images/mock/chain-1.jpg"]
    },
    {
        _id: "7",
        name: "Diamond Engagement Ring",
        description: "Elegant engagement ring with a beautiful center stone.",
        availability: true,
        category: "Rings",
        measure: 8,
        weight: 3.9,
        caratage: "18K",
        photos: ["/images/mock/ring-3.jpg"]
    },
    {
        _id: "8",
        name: "Tennis Gold Bracelet",
        description: "Elegant bracelet featuring sparkling gemstones.",
        availability: false,
        category: "Bracelets",
        measure: 18,
        weight: 9.2,
        caratage: "18K",
        photos: ["/images/mock/bracelet-2.jpg"]
    }
];

export function getMockPieces({pageParam,category,caratage,availability}: {pageParam: number;category: string;caratage: string;availability: string;}) {
    const pageSize = 4;

    const filteredPieces = mockPieces.filter(piece => {
        return (
            (!category || piece.category === category) &&
            (!caratage || piece.caratage === caratage) &&
            (!availability || String(piece.availability) === availability)
        );
    });

    const start = (pageParam - 1) * pageSize;
    const pieces = filteredPieces.slice(start, start + pageSize);

    return {
        pieces,
        nextPage: start + pageSize < filteredPieces.length ? pageParam + 1 : null
    };
}

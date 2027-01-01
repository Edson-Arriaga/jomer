
"use client"

import { Suspense, useEffect } from "react"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useRouter, useSearchParams } from "next/navigation";
import Loading from "@/components/ui/Loading"
import { useIsBottom } from "@/hooks/useIsBottom";
import FilterControls from "@/components/catalog/FilterControls";
import { useScreenSize } from "@/hooks/useScreenSize";
// import { getPieces } from "@/services/pieces/PieceAPI";
import PieceCard from "@/components/catalog/PieceCard";
import { getMockPieces } from "@/data/mockPieces";

function CatalogContent() {
    const searchParams = useSearchParams()
    const category = searchParams.get('category') || '';
    const caratage = searchParams.get('caratage') || '';
    const availability = searchParams.get('availability') || '';

    const {isBottom} = useIsBottom()
    const {width} = useScreenSize()
    const router = useRouter()

    const { data, fetchNextPage, isLoading, isError, isFetchingNextPage, hasNextPage } = useInfiniteQuery({
        queryKey: ['pieces', category, caratage, availability],
        queryFn: ({ pageParam }) => getMockPieces({ pageParam, category, caratage, availability }),
        getNextPageParam: (lastPage) => lastPage?.nextPage,
        initialPageParam: 1,
        retry: 2,
    });

    useEffect(() => {
        if(isBottom && hasNextPage && !isFetchingNextPage) fetchNextPage()
    }, [isBottom, hasNextPage, isFetchingNextPage, fetchNextPage])

    useEffect(() => {
        if (isError) {
            router.replace('/404')
        }
    }, [isError, router])

    if (isLoading) return <Loading />

    const totalPieces = data?.pages.reduce((acc, page) => acc + (page?.pieces?.length || 0), 0);

    return (
        <>
            <h1 className="text-center mt-10 text-[2.6rem] sm:text-5xl uppercase mb-3 after:bg-black after:block after:w-64 after:h-0.5 after:mx-auto after:mt-3 before:bg-black before:block before:w-64 before:h-0.5 before:mx-auto before:mb-4">Catálogo</h1>
            <p className="text-center font-bold pb-10 px-14">*Las piezas disponibles están listas para entrega inmediata.</p>

            <div className="grid grid-cols-1 lg:grid-cols-4">
                <div className="lg:col-span-1 mb-10">
                    <FilterControls
                        category={category}
                        caratage={caratage}
                        availability={availability}
                        searchParams={searchParams}
                    />
                </div>

                <div className="lg:col-span-3 w-full mb-5 px-2 grid gap-x-2 gap-y-8 grid-cols-2 xs:px-30 md:px-20 xs:grid-cols-3 lg:px-10 lg:grid-cols-4">
                    {totalPieces === 0 ? (
                        <div className="col-span-3 text-center w-full mt-10 mb-36">
                            <p className="font-bold uppercase text-xl">No hay piezas con esas características.</p>
                        </div>
                    ) : (
                        <>
                            {data?.pages.map(page => page?.pieces.map(piece => (
                                <PieceCard
                                    key={piece._id}
                                    piece={piece}
                                />
                            )))}
                        </>
                    )}

                    {isFetchingNextPage && <div className="lg:col-span-4 text-center w-full"><Loading /></div>}
                </div>
            </div>

            {width >= 1024 && <div className="inset-0 z-10 w-10 fixed bg-black" />}
        </>
    )
}

export default function Catalog() {
    return (
        <Suspense fallback={<Loading />}>
            <CatalogContent />
        </Suspense>
    )
}
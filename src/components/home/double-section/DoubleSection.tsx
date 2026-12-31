import Link from 'next/link'

export default function DoubleSection() {
  return (
    <div className='flex flex-col sm:flex-row overflow-hidden relative text-center'>
        <div className="absolute-decoration-bottom bg-white h-32 absolute w-full -top-10 z-10"></div>
        
        <div className='overflow-hidden cursor-pointer relative hover:scale-105 transition-transform'>
            <Link
                href={'/catalog'}
                className='inset-0 absolute text-white z-10 flex justify-center items-center uppercase text-4xl top-24 sm:top-0 sm:text-5xl font-bold hover:scale-110 transition-transform'>
            Catalog</Link>
            <img className='brightness-50 ' src="/images/decor/decor-2.jpg" alt="Jomer Decor" loading='lazy' />
        </div>
        <div className='overflow-hidden cursor-pointer relative hover:scale-105 transition-transform'>
            <Link
                href={'/favorites'}
                className='inset-0 absolute text-white z-10 flex justify-center items-center uppercase text-4xl -top-12 sm:top-0 sm:text-5xl font-bold hover:scale-110 transition-transform'>
            Favirite Pieces</Link>
            <img className='hover:scale-105 transition-transform brightness-50 ' src="/images/decor/decor-3.jpg" alt="Jomer Decor" loading='lazy' />
        </div>

        <div className="absolute-decoration-top bg-white h-32 absolute w-full -bottom-10"></div>
    </div>
  )
}

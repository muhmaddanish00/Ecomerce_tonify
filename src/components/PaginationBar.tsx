
import { FaAngleDoubleRight } from "react-icons/fa";
import { FaAngleDoubleLeft } from "react-icons/fa";
import Link from 'next/link';
import React, { JSX } from 'react'
interface PaginationBarProps{
    currentPages: number;
    totalPages: number;
}

function PaginationBar({currentPages,totalPages}:PaginationBarProps) {
    const maxPage = Math.min(totalPages,Math.max(currentPages + 4, 10  ))
    const minPage = Math.max(1, Math.min(currentPages -5, maxPage - 9));
    const numberPageItems: JSX.Element[] = []
    for(let page = minPage; page <= maxPage; page++){
        numberPageItems.push(
            <Link href={'?page=' + page} key={page}
            className={`joint-item m-2 btn ${currentPages === page ? "btn-active pointer-events-none":""}`}>{page}</Link>
        )
    }
    return (
        <>
        <div className='joint hidden sm:block m-2'>
            {numberPageItems}
        </div>
        <div className='sm:hidden block'>
            {currentPages > 1 &&
            <Link href={"?page=" + (currentPages - 1)} className='btn joint-items'><FaAngleDoubleLeft /></Link>
            }
            <button className='joint-item btn pointer-events-none'>Page {currentPages}</button>
            <Link href={"?page=" + (currentPages + 1)} className='btn joint-items'><FaAngleDoubleRight/></Link>
            
        </div>
        </>
    )

}

export default PaginationBar

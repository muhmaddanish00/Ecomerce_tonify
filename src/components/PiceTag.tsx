import formats from '@/lib/formats';
import React from 'react'

interface PriceTagProps {
    price: number;
    className? : string;
}
function PiceTag({price, className}: PriceTagProps) {
    
  return (
    <span className={`badge badge-outline  ${className}`}>
        {formats(price)}
      
    </span>
  )
}

export default PiceTag

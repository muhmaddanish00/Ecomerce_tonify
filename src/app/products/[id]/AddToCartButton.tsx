"use client";
import React, { useState, useTransition } from "react";
import { FaCartPlus } from "react-icons/fa6";
interface addToCartButtonProps {
  productId: string;
  incrementProductQuantity: (productId: string) => Promise<void>;
}
function AddToCartButton({
  productId,
  incrementProductQuantity,
}: addToCartButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);

  return (
    <div className="flex items-center mt-20 mb-3">
      <button
        onClick={() => {
          setSuccess(false);
          startTransition(async () => {
            await incrementProductQuantity(productId);
            setSuccess(true);
          });
        }}
        className="cursor-pointer btn  btn-primary  flex items-center"
      >
        Add to Cart
      <FaCartPlus />
      </button>
      

      {isPending && <span className="loading mx-2 loading-ball" />}
      {!isPending && success && (
          <span className="success-message mx-2 text-green-700 font-medium">Added to Cart</span>
        )}
      
    </div>
  );
}
export default AddToCartButton;

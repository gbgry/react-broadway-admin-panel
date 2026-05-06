import { useState, type BaseSyntheticEvent } from "react";
import {
  SingleRowBill
} from "../components/pos/BillRow";
import { Heading } from "../components/ui/typography/Headings";
import { useOrderContext } from "../lib/hooks/useOrder";
import CalculationBlock from "../components/pos/Calculation";

export default function BillCreate() {
  const { billRows, handleAddMoreButtonClick, discount, handleDiscountChange } =
    useOrderContext();

  return (
    <>
      <section className="w-full bg-gray-300 h-full p-5 flex flex-col gap-5">
        <Heading className="text-4xl! font-semibold">Order Placement</Heading>

        <form>
          <section className="flex w-full bg-gray-100 p-3 gap-5">
            <article className="w-3/4 shadow p-3">
              <div className="flex flex-col gap-1">
                <div className="flex gap-2 border-b">
                  <p className="text-lg font-semibold w-full">Particular</p>
                  <p className="text-lg font-semibold w-60">Rate</p>
                  <p className="text-lg font-semibold w-20">Quantity</p>
                  <p className="text-lg font-semibold w-60">Total</p>
                  <p className="w-10"></p>
                </div>
                <div className="h-150 overflow-y-scroll">
                  {billRows &&
                    billRows.map(
                      (_, index: number) => (
                        <SingleRowBill idx={index} key={index} />
                      ),
                    )}
                </div>
              </div>
              Table Design
            </article>
            <div className="w-1/4 flex flex-col gap-5 p-5">
              <CalculationBlock />
            </div>
          </section>
        </form>
      </section>
    </>
  );
}

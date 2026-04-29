import { useState, type BaseSyntheticEvent } from "react";
import {
  SingleRowBill,
  type IBillSingleRowData,
} from "../components/pos/BillRow";
import { Heading } from "../components/ui/typography/Headings";

export default function BillCreate() {
  const [billRows, setBillRows] = useState<IBillSingleRowData[]>([
    { product: "", quantity: 1, rate: 100, total: 0 },
  ]);

  const [discount, setDiscount] = useState<number>(0);
  const handleAddMoreButtonClick = (e: BaseSyntheticEvent) => {
    e.preventDefault();
    setBillRows([
      ...billRows,
      { product: "b", quantity: 1, rate: 100, total: 0 },
    ]);
  };

  const handleRemoveRowButtonClick = (idx: number) => {
    let rows = [...billRows];
    rows.splice(idx, 1);
    if (rows.length <= 0) {
      rows = [{ product: "b", quantity: 1, rate: 100, total: 0 }];
    }
    setBillRows([...rows]);
  };

  const subTotal = billRows.reduce(
    (acc: number, row: IBillSingleRowData) =>
      acc + Number(row.rate) * Number(row.quantity),
    0,
  );

  const tax = (subTotal - discount) * 0.13;
  const totalAmt = (subTotal - discount) * tax;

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
                      (singleRow: IBillSingleRowData, index: number) => (
                        <SingleRowBill
                          billRows={billRows}
                          setBillRows={setBillRows}
                          // row={singleRow}
                          idx={index}
                          removeEvent={handleRemoveRowButtonClick}
                          key={index}
                        />
                      ),
                    )}
                </div>
              </div>
              Table Design
            </article>
            <div className="w-1/4 flex flex-col gap-5 p-5">
              <div className="w-full">
                <button
                  type="button"
                  onClick={handleAddMoreButtonClick}
                  className="w-full bg-teal-900 text-white flex justify-center items-center rounded-md p-2 hover:cursor-pointer transition hover:scale-103 hover:bg-teal-950"
                >
                  + Add Product
                </button>
              </div>
              <div className="text-2xl!">Billing</div>
              <section className="flex flex-col gap-3">
                <div className="flex w-full gap-5 justify-between border-b border-gray-200">
                  <strong>Sub-Total(Npr.):</strong>
                  <p className="text-lg font-semibold">{subTotal}</p>
                </div>
                <div className="flex w-full gap-5 justify-between border-b pb-3 border-gray-200 items-center">
                  <strong>Discount(Npr.):</strong>
                  {/* <p className="text-lg font-semibold"> */}
                  <input
                    type="number"
                    min={0}
                    defaultValue={discount}
                    onChange={(e) => {
                      setDiscount(+e.target.value);
                    }}
                    className="w-1/2 shadow p-1 bg-white border border-gray-200 rounded-md"
                    placeholder="1"
                  />
                  {/* </p> */}
                </div>

                <div className="flex w-full gap-5 justify-between">
                  <strong>Tax(13%):</strong>
                  <p className="text-lg font-semibold">Npr. {tax.toFixed(2)}</p>
                </div>

                <div className="flex w-full gap-5 justify-between border-t items-center">
                  <strong>Grand Total(Npr.):</strong>
                  <p className="text-lg font-semibold w-full">
                    {totalAmt.toFixed(2)}
                  </p>
                </div>
              </section>
              <section className="flex flex-col gap-3">
                <input
                  type="search"
                  className="w-full shadow p-2 bg-white border-gray-200 rounded-md"
                  placeholder="Enter Customer's name..."
                />

                <button className="w-full bg-orange-700 text-white flex items-center justify-center p-2 rounded-md">
                  Proceed to pay
                </button>
              </section>
            </div>
          </section>
        </form>
      </section>
    </>
  );
}

import React, { useState } from "react";
import { numberWithCommaISO } from "@/lib/utils";
import { sortArray } from "@/lib/utils";




const DuesSummarize = ({ message, id, data }) => {
    const [customers, setCustomers] = useState([]);
    const [sales, setSales] = useState([]);
    const [salesSummary, setSalesSummary] = useState([]);
    const [payments, setPayments] = useState([]);

    const [saleTotal, setSaleTotal] = useState("0");
    const [paymentTotal, setPaymentTotal] = useState("0");
    const [balanceTotal, setBalanceTotal] = useState("0");


    const [show, setShow] = useState(false);


    const showEditForm = () => {
        setShow(true);
        console.log(id, data)
        const { matchSales, matchPayments, totalStale, totalPayment, balance } = data;

        const salesByProduct = matchSales.reduce((acc, sale) => {
            const key = sale.product_name;
            if (!acc[key]) {
                acc[key] = { product_name: key, qty: 0, price: sale.price, total: 0 };
            }
            const qty = Number(sale.qty) || 0;
            const price = Number(sale.price) || 0;
            acc[key].qty += qty;
            acc[key].total += qty * price;
            return acc;
        }, {});
        const summary = Object.values(salesByProduct);

        const sortSale = matchSales.sort((a, b) => sortArray(new Date(b.dt), new Date(a.dt)));
        const sortPayment = matchPayments.sort((a, b) => sortArray(new Date(b.dt), new Date(a.dt)));
        
        setCustomers(data);  
        setSales(sortSale);
        setSalesSummary(summary);
        setPayments(sortPayment);

        //---------------------------
        setSaleTotal(totalStale);
        setPaymentTotal(totalPayment);
        setBalanceTotal(balance);

    };


    const closeAddForm = () => {
        setShow(false);
    }


    const printClick = () => {
        const printElement = document.getElementById("printBody");
        if (!printElement) return;

        const printWindow = window.open("", "_blank", "width=900,height=650");
        if (!printWindow) return;

        const headContent = Array.from(document.head.querySelectorAll("link[rel='stylesheet'], style"))
            .map((node) => node.outerHTML)
            .join("");

        const now = new Date();
        const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

        printWindow.document.open();
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Print</title>
                    ${headContent}
                    <style>
                        @page {
                            size: A4 portrait;
                            margin: 0.5in;
                        }
                        @media print {
                            html, body {
                                margin: 0;
                                padding: 0;
                                background: #ffffff;
                                -webkit-print-color-adjust: exact;
                                print-color-adjust: exact;
                            }
                            #printBody {
                                width: 100%;
                                border: none;
                                box-shadow: none;
                            }
                            .print-header {
                                margin-top: 0.5in;
                                margin-bottom: 16px;
                                padding-bottom: 8px;
                                border-bottom: 1px solid #d1d5db;
                                text-align: center;
                                font-size: 20px;
                                font-weight: 700;
                                color: #1d4ed8;
                            }
                            .print-date {
                                margin-top: 4px;
                                font-size: 14px;
                                font-weight: 400;
                                color: #4b5563;
                            }
                        }
                    </style>
                </head>
                <body class="bg-white">
                <div class="print-header">
                    Customer Dues Details
                    <div class="print-date">${today}</div>
                </div>
                ${printElement.outerHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.onload = () => {
            printWindow.print();
            printWindow.close();
        };
    }

    return (
        <>
            {show && (

                <div  id="printForm" className="fixed left-0 top-[60px] right-0 bottom-0 p-4 bg-gray-500/50 z-10 overflow-auto">
                    <div className="w-full lg:w-3/4 mx-auto my-8 bg-white border-2 border-gray-300 rounded-md shadow-md duration-500">
                        <div className="flex items-center justify-between gap-4 rounded-t-md border-b border-blue-800/30 bg-gradient-to-r from-blue-700 to-blue-600 px-6 py-4 text-white shadow-sm">
                            <div className="min-w-0">
                                <h1 className="truncate text-xl font-semibold tracking-tight">Customer Dues Summarize</h1>
                                <p className="mt-0.5 text-sm text-blue-100">Account statement &amp; transaction history</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                                <button
                                    onClick={printClick}
                                    type="button"
                                    className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-medium text-white ring-1 ring-inset ring-white/25 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z" />
                                    </svg>
                                    Print
                                </button>
                                <button
                                    onClick={closeAddForm}
                                    type="button"
                                    aria-label="Close"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-md text-blue-100 ring-1 ring-inset ring-white/25 transition hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor" className="h-5 w-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div id="printBody" className="p-4 border-0 text-black">

                            <div className="w-full mb-12 p-4 bg-white border-2 border-gray-300 shadow-md rounded-md overflow-auto">
                            <p className="text-start">
                                Name: <strong>{customers.name}</strong><br />
                                Business Name: {customers.businessName}<br />
                                Address: {customers.address}<br />
                                Mobile: {customers.mobile}<br />
                                <strong>Balance Amount: {numberWithCommaISO(customers.balance)}</strong>
                            </p>
                            </div>


                            <div className="w-full mt-12 p-4 bg-white border-2 border-gray-300 shadow-md rounded-md overflow-auto">
                                <h1 className="w-full py-2 text-xl font-bold text-center text-blue-700 underline">Product Summary</h1>

                                <table className="w-full border border-gray-200">
                                    <thead>
                                        <tr className="w-full bg-gray-200">
                                            <th className="text-center border-b border-gray-200 px-4 py-1">SL</th>
                                            <th className="text-center border-b border-gray-200 px-4 py-1">Product Name</th>
                                            <th className="text-center border-b border-gray-200 px-4 py-1">Meter</th>
                                            <th className="text-center border-b border-gray-200 px-4 py-1">Price</th>
                                            <th className="text-end border-b border-gray-200 px-4 py-1">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {salesSummary.length ? (
                                            salesSummary.map((item, i) => (
                                                <tr className="border-b border-gray-200 hover:bg-gray-100" key={item.product_name}>
                                                    <td className="text-center py-1 px-4">{i+1}.</td>
                                                    <td className="text-center py-1 px-4">{item.product_name}</td>
                                                    <td className="text-center py-1 px-4">{(item.qty).toFixed(2)}</td>
                                                    <td className="text-center py-1 px-4">{(item.price).toFixed(2)}</td>
                                                    <td className="text-end py-1 px-4">{numberWithCommaISO(item.total)}</td>
                                                </tr>
                                            ))
                                        ) : null}
                                    </tbody>
                                </table>

                            </div>


                            <div className="w-full mt-12 p-4 bg-white border-2 border-gray-300 shadow-md rounded-md overflow-auto">
                                <h1 className="w-full py-2 text-xl font-bold text-center text-blue-700 underline">Payment details</h1>
                                <p className="w-full py-2 text-md  text-center text-black">Total Amount: {numberWithCommaISO(paymentTotal)}</p>

                                <table className="w-full border border-gray-200">
                                    <thead>
                                        <tr className="w-full bg-gray-200">
                                            <th className="text-center border-b border-gray-200 px-4 py-1">SL</th>
                                            <th className="text-center border-b border-gray-200 px-4 py-1">Data</th>
                                            <th className="text-center border-b border-gray-200 px-4 py-1">Payment Type</th>      
                                            <th className="text-end border-b border-gray-200 px-4 py-1">Total</th>
                                            <th className="text-start border-b border-gray-200 px-4 py-1">Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.length ? (
                                            payments.map((payment, i) => (
                                                <tr className="border-b border-gray-200 hover:bg-gray-100" key={payment.id}>
                                                    <td className="text-center py-1 px-4">{i+1}.</td>
                                                    <td className="text-center py-1 px-4">{payment.dt}</td>
                                                    <td className="text-center py-1 px-4">{payment.cashType}</td>
                                                    <td className="text-end py-1 px-4">{numberWithCommaISO(payment.amount)}</td>
                                                    <td className="text-start py-1 px-4">{payment.remarks}</td>
                                                </tr>
                                            ))
                                        ) : null}
                                    </tbody>
                                </table>

                            </div>


                            <div className="w-full mt-12 p-4 bg-white border-2 border-gray-300 shadow-md rounded-md overflow-auto">
                                <h1 className="w-full py-2 text-xl font-bold text-center text-blue-700 underline">Balance</h1>
                                <p className="w-full py-2 text-md  text-center text-black">Total Amount: {numberWithCommaISO(balanceTotal)}</p>
                            </div>


                            <div className="w-full mt-4 flex justify-start pointer-events-auto print:hidden">
                                <input type="button" onClick={closeAddForm} value="Close" className="bg-pink-600 hover:bg-pink-800 text-white text-center mt-3 mx-0.5 px-4 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 cursor-pointer" />
                            </div>

                        </div>
                    </div>
                </div>






            )}
            <button onClick={showEditForm} title="Edit" className="px-1 py-1 hover:bg-teal-300 rounded-md transition duration-500 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="w-8 h-6 stroke-black">
                    <circle cx="50" cy="50" r="45" fill="#2563eb" stroke="#0f172a" stroke-width="3" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            </button>
        </>
    )
}
export default DuesSummarize;







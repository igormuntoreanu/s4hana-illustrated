import { coreChapters } from "./chapters-core";
import { makeChapters } from "./chapters-make";
import { opsChapters } from "./chapters-ops";
import { restChapters } from "./chapters-rest";
import type { Chapter, Lesson, ModuleMapRow, Walk } from "./types";

export { EDITION } from "./edition";
export type { Chapter, Lesson, ModuleMapRow, Walk } from "./types";

export const chapters: Chapter[] = [
  ...coreChapters,
  ...opsChapters,
  ...makeChapters,
  ...restChapters,
];

export const walks: Walk[] = [
  {
    id: "record-to-report",
    name: "Record to report",
    summary:
      "Operational documents post once. Close completes the journal. Group reporting consolidates when the group must publish one set of numbers.",
    steps: [
      { chapterId: "foundation", text: "The company code, ledger, and accounting principle decide where a posting lands." },
      { chapterId: "finance", text: "A billing document, a supplier invoice, a goods movement, or a depreciation run writes ACDOCA." },
      { chapterId: "controlling", text: "The same line carries cost center, order, and profitability segment, so margin and cost reports agree with the ledger." },
      { chapterId: "finance", text: "Entity close depreciates, settles, revalues, and locks the period. Statutory reports read the closed journal." },
      { chapterId: "finance", text: "Group reporting collects the units, matches intercompany, translates, and eliminates." },
    ],
  },
  {
    id: "procure-to-pay",
    name: "Procure to pay",
    summary: "A need becomes a commitment, a receipt, an invoice, and a payment. Finance sees each valuated step.",
    steps: [
      { chapterId: "procurement", text: "A requisition is approved and sourced to a supplier, a contract, or an info record." },
      { chapterId: "procurement", text: "The purchase order is the commitment. Output sends it to the supplier." },
      { chapterId: "inventory", text: "Goods receipt posts the material document. Quality inspection may hold the stock." },
      { chapterId: "quality", text: "If an inspection lot exists, the usage decision releases the quantity." },
      { chapterId: "procurement", text: "Invoice verification matches order, receipt, and invoice. A block stops payment." },
      { chapterId: "finance", text: "The payment run clears the supplier open item and bank communication pays it." },
    ],
  },
  {
    id: "order-to-cash",
    name: "Order to cash",
    summary: "A customer order is priced and confirmed, shipped, billed, and collected.",
    steps: [
      { chapterId: "sales", text: "The sales order takes partner functions, pricing, and the credit check." },
      { chapterId: "logistics", text: "Available-to-promise confirms the schedule line. Business process scheduling can set the dates behind that promise." },
      { chapterId: "logistics", text: "The outbound delivery picks, packs, and posts goods issue. EWM executes the bin work when the storage location is warehouse-managed." },
      { chapterId: "sales", text: "Billing creates the customer invoice and the accounting document." },
      { chapterId: "finance", text: "The receivable is cleared by an incoming payment. Credit, dunning, and disputes sit on the same partner." },
      { chapterId: "controlling", text: "Margin analysis reads revenue and cost of goods sold from the journal, by market segment." },
    ],
  },
  {
    id: "plan-to-produce",
    name: "Plan to produce",
    summary: "Demand is planned, the order is released, components are consumed, and the product is received and costed.",
    steps: [
      { chapterId: "manufacturing", text: "The production version names the BOM and the routing MRP will explode." },
      { chapterId: "manufacturing", text: "MRP Live creates planned orders and purchase requisitions for shortages." },
      { chapterId: "procurement", text: "External shortages become purchase orders and goods receipts." },
      { chapterId: "manufacturing", text: "The production order is released, components are issued, operations are confirmed, and the product is received." },
      { chapterId: "quality", text: "An inspection lot at goods receipt from production can hold the stock until the usage decision." },
      { chapterId: "controlling", text: "Order cost, WIP, and variance explain the difference between plan and actual. Inventory value follows the material ledger." },
    ],
  },
  {
    id: "maintain",
    name: "Maintain to settle",
    summary: "A technical object needs work. The order consumes parts and labor. Cost settles into finance.",
    steps: [
      { chapterId: "asset", text: "The functional location or equipment identifies the object. A plan may already have created the due order." },
      { chapterId: "asset", text: "A request is screened and planned. Permit to work clears hazardous jobs before execution." },
      { chapterId: "inventory", text: "Spare parts are reserved and issued to the order, or purchased." },
      { chapterId: "people", text: "Time is confirmed on the order, from a job confirmation or a time sheet." },
      { chapterId: "finance", text: "Settlement posts the collected cost to the cost center, the WBS, or the asset." },
    ],
  },
  {
    id: "project-to-cash",
    name: "Project to cash",
    summary: "A project structures the work, buys and books what it needs, and bills or settles the result.",
    steps: [
      { chapterId: "projects", text: "The WBS holds budget and cost. The network holds schedule, activities, and components." },
      { chapterId: "procurement", text: "Project components and external services become requisitions and purchase orders." },
      { chapterId: "people", text: "Hours arrive on the network activity or the WBS through the time sheet or a confirmation." },
      { chapterId: "sales", text: "A customer project can bill from a billing plan or from the resources consumed." },
      { chapterId: "finance", text: "Actuals sit on the WBS in the journal. Settlement moves the balance to the promised receiver." },
    ],
  },
  {
    id: "service-to-cash",
    name: "Service to cash",
    summary: "A contract or a request becomes a service order, a confirmation, and a bill.",
    steps: [
      { chapterId: "service", text: "The contract or the warranty decides what is covered." },
      { chapterId: "service", text: "The service order plans labor and parts. In-house repair tracks the object on the bench." },
      { chapterId: "inventory", text: "Parts are issued or procured." },
      { chapterId: "service", text: "Confirmation records the work. Billing posts revenue, and revenue recognition follows the service item when configured." },
      { chapterId: "finance", text: "The customer open item is collected like any other receivable." },
    ],
  },
];

export const moduleMap: ModuleMapRow[] = [
  { ecc: "FI-GL, FI-AP, FI-AR, FI-AA", livesIn: "Finance", chapterId: "finance", note: "New GL and new asset accounting. Universal Journal." },
  { ecc: "CO-OM, CO-PC, CO-PA", livesIn: "Controlling, inside Finance scope", chapterId: "controlling", note: "Account-based margin analysis is the strategic profitability view." },
  { ecc: "TR, cash, credit", livesIn: "Treasury and cash", chapterId: "treasury", note: "Bank Account Management replaces the old house-bank habit." },
  { ecc: "MM-PUR, MM-IV", livesIn: "Sourcing and procurement", chapterId: "procurement", note: "Supplier is a business partner." },
  { ecc: "MM-IM", livesIn: "Inventory", chapterId: "inventory", note: "MATDOC replaces the old stock tables as the source of quantity." },
  { ecc: "LE-WM", livesIn: "Warehousing", chapterId: "warehouse", note: "EWM is the strategic warehouse. Stock Room Management is a restricted simple option." },
  { ecc: "LE-SHP, LE-TRA", livesIn: "Delivery and transport", chapterId: "logistics", note: "Basic shipping and TM are different depths." },
  { ecc: "PP, PP-PI, PP-REM", livesIn: "Manufacturing", chapterId: "manufacturing", note: "Production version is required for MRP." },
  { ecc: "QM", livesIn: "Quality management", chapterId: "quality", note: "Inspection lot and usage decision still gate the stock." },
  { ecc: "SD", livesIn: "Sales", chapterId: "sales", note: "Customer is a business partner. Billing posts the journal." },
  { ecc: "CS", livesIn: "Service", chapterId: "service", note: "S/4HANA Service replaces classic customer service for new designs." },
  { ecc: "PM", livesIn: "Asset management", chapterId: "asset", note: "Phase-based maintenance in Fiori, PM orders underneath." },
  { ecc: "PS", livesIn: "Projects and R&D", chapterId: "projects", note: "WBS remains the cost object. Portfolio is separate EPPM scope." },
  { ecc: "LO-VC, BOM, ECM", livesIn: "Projects and R&D", chapterId: "projects", note: "Product development foundation." },
  { ecc: "HCM, CATS", livesIn: "People", chapterId: "people", note: "Core HR in Enterprise Management is short. Enhanced HR is listed separately." },
  { ecc: "BW reports on ERP", livesIn: "Analytics", chapterId: "analytics", note: "Start from CDS and embedded analytics." },
];

export function chapterById(id: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.id === id);
}

export function lessonById(id: string): { chapter: Chapter; lesson: Lesson } | undefined {
  for (const chapter of chapters) {
    const lesson = chapter.lessons.find((item) => item.id === id);
    if (lesson) return { chapter, lesson };
  }
  return undefined;
}

export function allLessons(): { chapter: Chapter; lesson: Lesson }[] {
  return chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapter, lesson })));
}

export function lessonCount(): number {
  return chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0);
}

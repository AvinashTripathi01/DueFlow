export const triggers = [
  "PO acceptance",
  "Delivery",
  "Quality acceptance",
  "Final acceptance",
] as const;
export type Trigger = (typeof triggers)[number];
export type EventKind = Trigger | "Invoice submission";
export type Key = "ADV" | "DEL" | "FIN";
export interface Clause {
  id: Key;
  section: string;
  title: string;
  text: string;
}
export interface Contract {
  id: string;
  version: number;
  buyer: string;
  supplier: string;
  total: number;
  clauses: readonly Clause[];
}
export interface Term {
  id: Key;
  amount: number;
  days: number;
  triggers: Trigger[];
  submission: boolean;
}
export interface Evidence {
  id: string;
  term: Key;
  kind: EventKind;
  date: string;
  verified: boolean;
  source: string;
}
interface AccountingRecord {
  id: string;
  contract: string;
  target: string;
  amount: number;
  date: string;
}
export type Invoice = AccountingRecord;
export type Receipt = AccountingRecord;
export interface Allocation {
  receipt: string;
  term: Key;
  amount: number;
}
export interface Review {
  target: string;
  before: string;
  after: string;
  note: string;
  asOf: string;
}
export interface CounterpartyReview {
  contractId: string;
  version: number;
  supplier: string;
  buyer: string;
  source: string;
  asOf: string;
}
export interface Book {
  counterpartyReview?: CounterpartyReview;
  order:Contract;
  sourceText?:string;
  terms: Term[];
  approved: boolean;
  checked: Key[];
  asOf: string;
  evidence: Evidence[];
  invoices: Invoice[];
  receipts: Receipt[];
  allocations: Allocation[];
  reviews: Review[];
  disputed: Key[];
  invoiceLinks: Record<string, Key>;
}
export const contract: Contract = {
  id: "PO-2026-1042",
  version: 1,
  buyer: "Vertex Automotive",
  supplier: "Apex Precision Components",
  total: 50_000_000,
  clauses: [
    {
      id: "ADV",
      section: "7.1",
      title: "Advance",
      text: "20% advance payable within seven days of purchase order acceptance.",
    },
    {
      id: "DEL",
      section: "7.2",
      title: "Delivery",
      text: "70% payable within 30 days of delivery and quality acceptance, subject to submission of invoice.",
    },
    {
      id: "FIN",
      section: "7.3",
      title: "Final acceptance",
      text: "Remaining 10% payable within 45 days of final acceptance.",
    },
  ],
};
export const sampleTerms: readonly Term[] = [
  {
    id: "ADV",
    amount: 10_000_000,
    days: 7,
    triggers: ["PO acceptance"],
    submission: false,
  },
  {
    id: "DEL",
    amount: 35_000_000,
    days: 30,
    triggers: ["Delivery", "Quality acceptance"],
    submission: true,
  },
  {
    id: "FIN",
    amount: 5_000_000,
    days: 45,
    triggers: ["Final acceptance"],
    submission: false,
  },
];
const sample: Book = {
  order:contract,
  asOf: "2026-12-01",
  approved: false,
  checked: [],
  terms: structuredClone(sampleTerms.slice(0, 2)),
  invoices: [
    {
      id: "INV-A",
      contract: contract.id,
      target: "ADV",
      amount: 10_000_000,
      date: "2026-11-08",
    },
    {
      id: "INV-B",
      contract: contract.id,
      target: "DEL",
      amount: 35_000_000,
      date: "2026-12-01",
    },
  ],
  receipts: [
    {
      id: "RC-A",
      contract: contract.id,
      target: "ADV",
      amount: 10_000_000,
      date: "2026-11-08",
    },
  ],
  allocations: [{ receipt: "RC-A", term: "ADV", amount: 10_000_000 }],
  evidence: [
    {
      id: "EV-01",
      term: "ADV",
      kind: "PO acceptance",
      date: "2026-11-01",
      verified: true,
      source: "Signed order acknowledgement",
    },
    {
      id: "EV-02",
      term: "DEL",
      kind: "Delivery",
      date: "2026-11-05",
      verified: true,
      source: "Delivery challan DC-12",
    },
    {
      id: "EV-03",
      term: "DEL",
      kind: "Quality acceptance",
      date: "2026-11-10",
      verified: true,
      source: "Quality sign-off QA-14",
    },
    {
      id: "EV-04",
      term: "DEL",
      kind: "Invoice submission",
      date: "2026-11-10",
      verified: true,
      source: "Buyer acknowledgement of INV-B",
    },
  ],
  reviews: [],
  disputed: [],
  invoiceLinks: {},
};
function freezeFixture(value: object) {
  Object.freeze(value);
  for (const child of Object.values(value))
    if (child && typeof child === "object" && !Object.isFrozen(child))
      freezeFixture(child);
}
[contract, sampleTerms, sample].forEach(freezeFixture);
export function startBook(): Book {
  return structuredClone(sample);
}
export function paise(input: string): number {
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(input.trim());
  if (!m)
    throw Error("Enter a positive INR amount with up to two decimal places.");
  const value = Number(m[1] + (m[2] || "").padEnd(2, "0"));
  if (!Number.isSafeInteger(value) || value <= 0)
    throw Error("Amount is outside the supported range.");
  return value;
}
export function rupees(amount: number) {
  const value=BigInt(Math.abs(amount));
  const whole=new Intl.NumberFormat("en-IN").format(value/100n);
  const fraction=value%100n;
  return (amount<0?"−₹":"₹")+whole+(fraction?"."+String(fraction).padStart(2,"0"):"");
}
export function day(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    throw Error("Use a valid calendar date.");
  const n = Date.parse(date + "T00:00:00Z");
  if (!Number.isFinite(n) || new Date(n).toISOString().slice(0, 10) !== date)
    throw Error("Use a valid calendar date.");
  return n / 86400000;
}
export function dateLabel(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(day(date) * 86400000);
}
export function total(values: number[]) {
  return values.reduce((s, n) => {
    const sum = s + n;
    if (!Number.isSafeInteger(sum))
      throw Error("Combined amount exceeds supported precision.");
    return sum;
  }, 0);
}

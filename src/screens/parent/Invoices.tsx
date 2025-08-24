import React from "react";import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  SearchIcon,
  TrophyIcon,
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "../../components/ui/pagination";
import { Select, SelectTrigger, SelectValue } from "../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

// Invoice data for mapping
const invoices = [
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: false,
  },
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: true,
  },
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: false,
  },
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: false,
  },
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: false,
  },
  {
    id: "#INV2988",
    lesson: "קריאה והגיה למתקדמים",
    date: "1 במרץ 2024",
    status: "בתשלום",
    amount: "₪120",
    highlighted: false,
  },
];

const paginationNumbers = [1, 2, 3, "...", 8, 9, 10];

export default function Invoices(): JSX.Element {
  return (
    <div className="relative w-full min-h-screen bg-[#f6f7ff]">
      {/* Header */}
      <header className="w-full bg-white">
        <div className="relative w-full h-[150px] md:h-[206px]">
          <div className="h-full bg-[#fadb391a]">
            <img
              className="w-full h-full object-cover"
              alt="Mask group"
              src="/mask-group.png"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-start gap-4 p-4 md:p-12">
        <Card className="w-full rounded-[20px_20px_0px_0px] relative top-[-100px] md:top-[-180px] bg-white">
          <CardContent className="flex flex-col items-start gap-4 md:gap-6 p-3 md:p-5">
            {/* Student Profile Header */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-[70px] w-full">
              {/* Child Selector */}
              <div className="w-full md:w-auto">
                <Button className="w-full md:w-[168px] flex items-center justify-center gap-2 p-2.5 bg-[#4659f7] rounded-[72px] border border-solid [direction:rtl]">
                  <ChevronDownIcon className="w-6 h-6 text-white" />
                  <span className="text-white text-sm">בחר ילד</span>
                </Button>
              </div>

              {/* Student Info */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 w-full">
                <div className="order-2 md:order-1 flex flex-col items-center md:items-start flex-1">
                  <h2 className="text-2xl md:text-[32px] tracking-[-0.28px] leading-9 [direction:rtl]">
                    רומי בן ארי
                  </h2>
                  {/* Progress Bar Section */}
                  <div className="w-full py-3">
                    {/* ... existing progress bar code ... */}
                  </div>
                </div>
                {/* Profile Picture */}
                <div className="order-1 md:order-2">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-cover" style={{backgroundImage: "url(/img-1.png)"}} />
                </div>
              </div>
            </div>

            {/* Invoices Table Section */}
            <Card className="w-full rounded-xl overflow-hidden">
              <CardContent className="p-0">
                {/* Table Header */}
                <div className="flex flex-col items-start w-full bg-white">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 md:p-6 w-full">
                    {/* Search and Filters */}
                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto order-2 md:order-1">
                      <Button variant="outline" className="w-full md:w-auto">
                        סטטוס
                        <ChevronDownIcon className="w-5 h-5" />
                      </Button>
                      
                      <div className="w-full md:w-[360px]">
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-[52px] border [direction:rtl]">
                          <Input
                            className="flex-1 border-0 shadow-none"
                            placeholder="חפש חשבונית"
                          />
                          <SearchIcon className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="order-1 md:order-2 w-full md:w-auto">
                      <h3 className="text-lg font-semibold text-right [direction:rtl]">
                        כל החשבוניות
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Responsive Table */}
                <div className="overflow-x-auto w-full">
                  <Table>
                    {/* ... existing table header ... */}
                    <TableHeader className="bg-[#4e43f51a] hidden md:table-header-group">
                      {/* ... existing header code ... */}
                    </TableHeader>
                    
                    <TableBody>
                      {invoices.map((invoice, index) => (
                        <TableRow
                          key={index}
                          className={`flex flex-col md:table-row ${
                            invoice.highlighted ? "bg-[#ff95001a]" : ""
                          }`}
                        >
                          {/* Mobile View */}
                          <div className="md:hidden p-4 space-y-2">
                            <div className="flex justify-between">
                              <span>{invoice.id}</span>
                              <span>{invoice.amount}</span>
                            </div>
                            <div className="text-right">{invoice.lesson}</div>
                            <div className="flex justify-between">
                              <Badge>{invoice.status}</Badge>
                              <span>{invoice.date}</span>
                            </div>
                          </div>

                          {/* Desktop View */}
                          <TableCell className="hidden md:table-cell">
                            {/* ... existing desktop cells ... */}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Responsive Pagination */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4 py-5 border-t border-[#eaecf0]">
                  <div className="flex items-center gap-4 order-2 md:order-1">
                    <Select>
                      <SelectTrigger className="w-[90px]">
                        <SelectValue placeholder="10" />
                      </SelectTrigger>
                    </Select>
                    <span className="text-sm [direction:rtl]">
                      מציג 10 מתוך 100 חשבוניות
                    </span>
                  </div>

                  <Pagination className="order-1 md:order-2 w-full md:w-auto">
                    <PaginationContent className="flex-wrap justify-center gap-2">
                      {/* ... existing pagination content ... */}
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import React, { useEffect, useState, useRef } from "react";
import "./print.css";
import * as XLSX from "xlsx";
import SearchBox from "./components/SearchBox";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import PrintButton from "./components/PrintButton";

export default function App() {
  const [rows, setRows] = useState([]);
  const [companyColIndex, setCompanyColIndex] = useState(0);
  const [companies, setCompanies] = useState([]);
  const [selectedRowIdx, setSelectedRowIdx] = useState(null);

  // ref is attached to the root that will be cloned for printing
  const printableRef = useRef(null);

  useEffect(() => {
    fetch("/compony.xlsx")
      .then((res) => res.arrayBuffer())
      .then((ab) => {
        const workbook = XLSX.read(ab, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
        setRows(json);

        if (!json || json.length === 0) return;

        const header = (json[0] || []).map((c) => String(c || ""));
        let idx = header.findIndex((h) => /company|compony|name/i.test(h));
        if (idx === -1) idx = 0;
        setCompanyColIndex(idx);

        const comps = [];
        for (let i = 1; i < json.length; i++) {
          const row = json[i];
          const cell = row && row[idx] ? String(row[idx]).trim() : "";
          if (cell) comps.push({ title: cell, rowIndex: i });
        }
        setCompanies(comps);
      })
      .catch((err) => console.error("Failed to load Excel", err));
  }, []);

  function onCompanySelect(comp) {
    setSelectedRowIdx(comp ? comp.rowIndex : null);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Company Address Print Preview</h1>

            <div className="flex space-x-2">
              {/* pass the printableRef here */}
              <PrintButton contentRef={printableRef} />

              <a
                href="/compony.xlsx"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Edit Excel / Add Company
              </a>
            </div>
          </div>

          <SearchBox companies={companies} onSelect={onCompanySelect} />

          {/* Printable area: attach the ref to the root that centers content */}
          <div className="mt-8">
            <div
              id="print-root"
              ref={printableRef}
              className="print-root"
              style={{ minHeight: 420 }} /* ensures some height for preview centering */
            >
              <div className="print-wrapper">
                <div className="print-left">
                  <LeftPanel />
                </div>
                <div className="print-right">
                  <RightPanel rows={rows} selectedRowIdx={selectedRowIdx} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

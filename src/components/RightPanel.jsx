import React from "react";

/*
Right panel shows the selected row from the Excel sheet.
- It compacts the row: removes empty cells and renders the remaining cells as adjacent boxes (no gaps).
- The layout is styled to resemble a centered right-side card (like the screenshot).
*/
export default function RightPanel({ rows = [], selectedRowIdx = null }) {
  function getCompactedCells(rowIdx) {
    if (rowIdx === null || !rows[rowIdx]) return [];
    const row = rows[rowIdx];
    return (row || [])
      .map((c) => (c === null || c === undefined ? "" : String(c).trim()))
      .filter((x) => x !== "");
  }

  const cells = getCompactedCells(selectedRowIdx);

  return (
    <div className=" p-6 bg-white min-h-[220px] flex items-center justify-center">
      {selectedRowIdx === null ? (
        <div className="text-gray-500">No company selected — choose from the search box.</div>
      ) : cells.length === 0 ? (
        <div className="text-gray-500">Selected row contains no data.</div>
      ) : (
        <div className="w-full flex justify-center items-center">
          {/* make the right side look like the example: centered block with stacked text */}
          <div className="max-w-xl text-center justify-center mt-28">
            {/* Many sheets put the company name first — show it larger */}
            <div className="text-xl font-semibold mb-4">{cells[0]}</div>

            {/* show other cells stacked, centered */}
            <div className=" text-sm">
              {cells.slice(1).map((c, idx) => (
                <div key={idx} className="break-words">
                  {c}
                </div>
              ))}
            </div>

            {/* If you prefer each cell as small boxes horizontally, replace above with a grid */}
          </div>
        </div>
      )}
    </div>
  );
}

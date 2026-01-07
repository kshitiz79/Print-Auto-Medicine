import React from "react";

export default function PrintButton({ contentRef, fallbackId = "print-root", closeAfterPrint = true }) {
  const handlePrint = async () => {
    const node = (contentRef && contentRef.current) || document.getElementById(fallbackId);
    if (!node) {
      alert("Printable area not found. Make sure the element with id='print-root' exists.");
      return;
    }

    const clone = node.cloneNode(true);

    // Inline CSS for print
    const css = `
      @page { size: A4 landscape; margin: 0.4in 0.4in 0.4in 0.6in; }
      html, body { margin:0; padding:0; width:100%; height:100%; -webkit-print-color-adjust:exact; print-color-adjust:exact; font-family: Arial, Helvetica, sans-serif; }

      /* center the printable block on the page */
      #print-root { display:flex; justify-content:center; align-items:center; width:100%; height:100%; box-sizing:border-box; }
      .print-wrapper { display:flex; flex-direction:row; width:80%; min-height:33%; box-sizing:border-box; }
      .print-left { width:50%; padding:18px; box-sizing:border-box; border-right:3px solid #000; }
      .print-right { width:50%; padding:18px; box-sizing:border-box; margin-top:75px; }

      img { max-width:100%; height:auto; }

      /* === Custom styles to match LeftPanel.jsx + RightPanel.jsx === */
      .font-bold { font-weight: bold; }
      .text-lg { font-size: 14pt; }
      .italic { font-style: italic; }
      .text-sm { font-size: 11pt; }

      .font-semibold { font-weight: 600; }  /* RightPanel company name */
      .text-xl { font-size: 13pt; }  
      .mb-4 { margin-bottom: 1rem; }       /* RightPanel company name size */
      
      .text-center { text-align: center; }
.justify-center { justify-content: center; }
.items-center { align-items: center; }

    `;

    // create invisible iframe
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.style.overflow = "hidden";
    iframe.style.zIndex = "-1000";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`<!doctype html><html><head><meta charset="utf-8"><title>Print</title><style>${css}</style></head><body>`);
    doc.write(clone.outerHTML);
    doc.write(`</body></html>`);
    doc.close();

    // wait for images to load
    const waitForLoad = () =>
      new Promise((resolve) => {
        const win = iframe.contentWindow;
        const imgs = win.document.images;
        if (!imgs || imgs.length === 0) return resolve();
        let loaded = 0;
        for (let i = 0; i < imgs.length; i++) {
          if (imgs[i].complete) loaded++;
          else {
            imgs[i].addEventListener("load", () => {
              loaded++;
              if (loaded === imgs.length) resolve();
            });
            imgs[i].addEventListener("error", () => {
              loaded++;
              if (loaded === imgs.length) resolve();
            });
          }
        }
        if (loaded === imgs.length) resolve();
      });

    try {
      await waitForLoad();
      iframe.contentWindow.focus();
      setTimeout(() => {
        try {
          iframe.contentWindow.print();
        } catch (err) {
          console.error("Print call failed:", err);
          alert("Printing failed — check console for details.");
        } finally {
          if (closeAfterPrint) {
            setTimeout(() => {
              try { document.body.removeChild(iframe); } catch (e) {}
            }, 600);
          }
        }
      }, 200);
    } catch (err) {
      console.error("Error preparing print iframe:", err);
      try { document.body.removeChild(iframe); } catch (e) {}
      alert("Error preparing print — see console.");
    }
  };

  return (
    <button
      onClick={handlePrint}
      className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 no-print"
      type="button"
    >
      Print Preview / Print
    </button>
  );
}

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const BUILD_DIR = path.resolve(__dirname, "report_build");
const WORD_DIR = path.join(BUILD_DIR, "word");
const RELS_FILE = path.join(WORD_DIR, "_rels", "document.xml.rels");
const CONTENT_TYPES_FILE = path.join(BUILD_DIR, "[Content_Types].xml");
const DOC_XML_FILE = path.join(WORD_DIR, "document.xml");

/* ------------------------------------------------------------------ *
 * 1. Update [Content_Types].xml for jpeg / jpg / png
 * ------------------------------------------------------------------ */
let contentTypes = fs.readFileSync(CONTENT_TYPES_FILE, "utf8");
if (!contentTypes.includes('Extension="jpeg"')) {
  contentTypes = contentTypes.replace(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="jpg" ContentType="image/jpeg"/>'
  );
  fs.writeFileSync(CONTENT_TYPES_FILE, contentTypes, "utf8");
  console.log("Updated [Content_Types].xml");
}

/* ------------------------------------------------------------------ *
 * 2. Update word/_rels/document.xml.rels for all figures
 * ------------------------------------------------------------------ */
const relationships = [
  { id: "rId10", target: "media/figure_4_2_context.png" },
  { id: "rId11", target: "media/figure_4_3_dfd1.png" },
  { id: "rId12", target: "media/figure_4_4_dfd2_booking.png" },
  { id: "rId13", target: "media/figure_4_5_dfd2_quote.png" },
  { id: "rId14", target: "media/figure_4_6_dfd2_order.png" },
  { id: "rId15", target: "media/figure_4_7_er.png" },
  { id: "rId16", target: "media/figure_4_8_usecase.png" },
  { id: "rId17", target: "media/figure_4_9_class.png" },
  { id: "rId18", target: "media/figure_4_10_seq_booking.png" },
  { id: "rId19", target: "media/figure_4_11_seq_quote.png" },
  { id: "rId20", target: "media/figure_4_12_seq_order.png" },
  { id: "rId21", target: "media/figure_4_13_activity_booking.png" },
  { id: "rId22", target: "media/figure_4_14_activity_order.png" },
  { id: "rId23", target: "media/figure_4_15_state_booking.png" },
  { id: "rId24", target: "media/figure_4_16_state_order.png" },
  { id: "rId25", target: "media/figure_7_ui_flow.png" },
  { id: "rId26", target: "media/figure_logo.png" },
  { id: "rId27", target: "media/figure_nail1.jpg" },
  { id: "rId28", target: "media/figure_mehendi1.jpg" },
  { id: "rId29", target: "media/figure_earrings1.jpg" },
  { id: "rId30", target: "media/figure_reward.jpg" }
];

let relsXml = fs.readFileSync(RELS_FILE, "utf8");
relationships.forEach((r) => {
  if (!relsXml.includes(`Id="${r.id}"`)) {
    const entry = `<Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${r.target}"/>`;
    relsXml = relsXml.replace("</Relationships>", entry + "</Relationships>");
  }
});
fs.writeFileSync(RELS_FILE, relsXml, "utf8");
console.log("Updated document.xml.rels");

/* ------------------------------------------------------------------ *
 * Helper functions to generate OpenXML
 * ------------------------------------------------------------------ */
function escapeXml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function p(text, opts = {}) {
  const jc = opts.jc ? `<w:jc w:val="${opts.jc}"/>` : `<w:jc w:val="both"/>`;
  const sz = opts.sz || 24;
  const bold = opts.bold ? "<w:b/><w:bCs/>" : "";
  const italic = opts.italic ? "<w:i/><w:iCs/>" : "";
  const font = opts.font || "Times New Roman";
  const spaceBefore = opts.spaceBefore !== undefined ? opts.spaceBefore : 120;
  const spaceAfter = opts.spaceAfter !== undefined ? opts.spaceAfter : 120;
  const lineSpacing = opts.lineSpacing ? opts.lineSpacing : 360;
  const pageBreak = opts.pageBreak ? "<w:br w:type=\"page\"/>" : "";

  return `<w:p><w:pPr>${jc}<w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="${lineSpacing}" w:lineRule="auto"/><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>${bold}${italic}</w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>${bold}${italic}</w:rPr>${pageBreak}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h1(text, pageBreakBefore = true) {
  const pb = pageBreakBefore ? "<w:br w:type=\"page\"/>" : "";
  return `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="360" w:after="180"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr>${pb}<w:t>${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h2(text) {
  return `<w:p><w:pPr><w:spacing w:before="240" w:after="120"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h3(text) {
  return `<w:p><w:pPr><w:spacing w:before="180" w:after="80"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h4(text) {
  return `<w:p><w:pPr><w:spacing w:before="140" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p>`;
}

function body(text) {
  return p(text, { jc: "both", sz: 24, spaceBefore: 80, spaceAfter: 80 });
}

function bullet(text) {
  return `<w:p><w:pPr><w:ind w:left="400" w:hanging="240"/><w:spacing w:before="60" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Symbol" w:hAnsi="Symbol"/><w:sz w:val="24"/></w:rPr><w:t>•</w:t></w:r><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="24"/></w:rPr><w:tab/><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function figureImage(rId, widthEmu, heightEmu, caption) {
  const imgId = Math.floor(Math.random() * 1000000) + 1000;
  return `
<w:p>
  <w:pPr>
    <w:jc w:val="center"/>
    <w:spacing w:before="180" w:after="80"/>
  </w:pPr>
  <w:r>
    <w:drawing>
      <wp:inline distT="0" distB="0" distL="0" distR="0">
        <wp:extent cx="${widthEmu}" cy="${heightEmu}"/>
        <wp:effectExtent l="0" t="0" r="0" b="0"/>
        <wp:docPr id="${imgId}" name="Picture ${imgId}"/>
        <wp:cNvGraphicFramePr>
          <a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/>
        </wp:cNvGraphicFramePr>
        <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
          <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
            <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:nvPicPr>
                <pic:cNvPr id="${imgId}" name="image.png"/>
                <pic:cNvPicPr/>
              </pic:nvPicPr>
              <pic:blipFill>
                <a:blip r:embed="${rId}" cstate="print"/>
                <a:stretch><a:fillRect/></a:stretch>
              </pic:blipFill>
              <pic:spPr>
                <a:xfrm><a:off x="0" y="0"/><a:ext cx="${widthEmu}" cy="${heightEmu}"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </pic:spPr>
            </pic:pic>
          </a:graphicData>
        </a:graphic>
      </wp:inline>
    </w:drawing>
  </w:r>
</w:p>
<w:p>
  <w:pPr>
    <w:jc w:val="center"/>
    <w:spacing w:before="60" w:after="160"/>
    <w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>
  </w:pPr>
  <w:r>
    <w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>
    <w:t>${escapeXml(caption)}</w:t>
  </w:r>
</w:p>`;
}

function table(headers, rows, widths = []) {
  let totalW = 9800;
  if (widths.length === 0) {
    const w = Math.floor(totalW / headers.length);
    widths = headers.map(() => w);
  }

  let xml = `<w:tbl>
  <w:tblPr>
    <w:tblW w:w="${totalW}" w:type="dxa"/>
    <w:jc w:val="center"/>
    <w:tblBorders>
      <w:top w:val="single" w:sz="6" w:space="0" w:color="A0AEC0"/>
      <w:left w:val="single" w:sz="6" w:space="0" w:color="A0AEC0"/>
      <w:bottom w:val="single" w:sz="6" w:space="0" w:color="A0AEC0"/>
      <w:right w:val="single" w:sz="6" w:space="0" w:color="A0AEC0"/>
      <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
      <w:insideV w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
    </w:tblBorders>
    <w:tblCellMar>
      <w:top w:w="120" w:type="dxa"/>
      <w:left w:w="140" w:type="dxa"/>
      <w:bottom w:w="120" w:type="dxa"/>
      <w:right w:w="140" w:type="dxa"/>
    </w:tblCellMar>
  </w:tblPr>
  <w:tblGrid>`;
  widths.forEach((w) => {
    xml += `<w:gridCol w:w="${w}"/>`;
  });
  xml += `</w:tblGrid>`;

  // Header row
  xml += `<w:tr><w:trPr><w:tblHeader/></w:trPr>`;
  headers.forEach((h, i) => {
    xml += `<w:tc>
      <w:tcPr>
        <w:tcW w:w="${widths[i]}" w:type="dxa"/>
        <w:shd w:val="clear" w:color="auto" w:fill="EDF2F7"/>
        <w:vAlign w:val="center"/>
      </w:tcPr>
      <w:p>
        <w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr>
        <w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>${escapeXml(h)}</w:t></w:r>
      </w:p>
    </w:tc>`;
  });
  xml += `</w:tr>`;

  // Body rows
  rows.forEach((row, rIdx) => {
    const bgFill = rIdx % 2 === 1 ? "F7FAFC" : "FFFFFF";
    xml += `<w:tr>`;
    row.forEach((cell, cIdx) => {
      xml += `<w:tc>
        <w:tcPr>
          <w:tcW w:w="${widths[cIdx]}" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="${bgFill}"/>
          <w:vAlign w:val="center"/>
        </w:tcPr>
        <w:p>
          <w:pPr><w:jc w:val="left"/><w:spacing w:before="40" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="20"/></w:rPr></w:pPr>
          <w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="20"/></w:rPr><w:t>${escapeXml(cell)}</w:t></w:r>
        </w:p>
      </w:tc>`;
    });
    xml += `</w:tr>`;
  });

  xml += `</w:tbl>`;
  return xml;
}

function codeListing(filename, codeLines) {
  let xml = `<w:p>
    <w:pPr><w:spacing w:before="140" w:after="40"/><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:b/><w:sz w:val="20"/><w:color w:val="2B6CB0"/></w:rPr></w:pPr>
    <w:r><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:b/><w:sz w:val="20"/><w:color w:val="2B6CB0"/></w:rPr><w:t>Listing: ${escapeXml(filename)}</w:t></w:r>
  </w:p>`;

  xml += `<w:tbl>
  <w:tblPr>
    <w:tblW w:w="9800" w:type="dxa"/>
    <w:jc w:val="center"/>
    <w:tblBorders>
      <w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E0"/>
      <w:left w:val="single" w:sz="4" w:space="0" w:color="CBD5E0"/>
      <w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E0"/>
      <w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E0"/>
      <w:insideH w:val="none"/>
      <w:insideV w:val="none"/>
    </w:tblBorders>
    <w:tblCellMar>
      <w:top w:w="80" w:type="dxa"/>
      <w:left w:w="120" w:type="dxa"/>
      <w:bottom w:w="80" w:type="dxa"/>
      <w:right w:w="120" w:type="dxa"/>
    </w:tblCellMar>
  </w:tblPr>
  <w:tblGrid><w:gridCol w:w="9800"/></w:tblGrid>
  <w:tr><w:tc><w:tcPr><w:tcW w:w="9800" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>`;

  codeLines.forEach((line) => {
    xml += `<w:p>
      <w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="17"/><w:szCs w:val="17"/><w:color w:val="1A202C"/></w:rPr></w:pPr>
      <w:r><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="17"/><w:szCs w:val="17"/><w:color w:val="1A202C"/></w:rPr><w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r>
    </w:p>`;
  });

  xml += `</w:tc></w:tr></w:tbl>`;
  return xml;
}

module.exports = {
  DOC_XML_FILE,
  WORD_DIR,
  p,
  h1,
  h2,
  h3,
  h4,
  body,
  bullet,
  figureImage,
  table,
  codeListing,
  escapeXml
};

console.log("Report builder base helpers initialized successfully.");

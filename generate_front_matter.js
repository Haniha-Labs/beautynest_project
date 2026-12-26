"use strict";

const { p, h1, h2, h3, body, bullet, table, figureImage } = require("./report_builder_base");

function getFrontMatterXml(originalAbstractXml) {
  let xml = "";

  /* ------------------------------------------------------------------ *
   * 1. TITLE / COVER PAGE
   * ------------------------------------------------------------------ */
  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="720" w:after="180"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="38"/><w:szCs w:val="38"/><w:color w:val="1A365D"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="38"/><w:szCs w:val="38"/><w:color w:val="1A365D"/></w:rPr><w:t>BEAUTYNEST</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="360"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="2D3748"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="2D3748"/></w:rPr><w:t>AN ON-DEMAND HOME BEAUTY SERVICES &amp; ACCESSORIES PLATFORM</w:t></w:r></w:p>`;

  // BeautyNest Logo
  xml += figureImage("rId26", 2400000, 1600000, "BeautyNest Official Platform Logo");

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="240" w:after="80"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:t>A Project Report Submitted in Partial Fulfillment of the Requirements for the Award of the Degree of</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="240"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="2B6CB0"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="2B6CB0"/></w:rPr><w:t>BACHELOR OF COMPUTER APPLICATIONS</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="240" w:after="80"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:t>Submitted By:</w:t></w:r></w:p>`;

  xml += `<w:tbl>
  <w:tblPr><w:tblW w:w="9200" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
  <w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4600"/></w:tblGrid>
  <w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>ANGELIN RAFALA. A</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Register No: U18GH24S0036</w:t></w:r></w:p>
    </w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>HANIHA. R</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Register No: U18GH24S0007</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
  </w:tbl>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="240" w:after="80"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:t>Under the Esteemed Guidance of:</w:t></w:r></w:p>`;

  xml += `<w:tbl>
  <w:tblPr><w:tblW w:w="9200" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
  <w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4600"/></w:tblGrid>
  <w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Mrs. CHITHRA AV</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Dept. of Computer Science</w:t></w:r></w:p>
    </w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Ms. VISMAYA</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Dept. of Computer Science</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
  </w:tbl>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="400" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="1A365D"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="1A365D"/></w:rPr><w:t>DEPARTMENT OF COMPUTER SCIENCE</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t>BENGALURU CITY UNIVERSITY</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="60" w:after="120"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:t>ACADEMIC YEAR 2025 – 2026</w:t></w:r></w:p>`;

  /* ------------------------------------------------------------------ *
   * 2. CERTIFICATE PAGE
   * ------------------------------------------------------------------ */
  xml += h1("CERTIFICATE", true);

  xml += body("This is to certify that the project report entitled \"BEAUTYNEST: AN ON-DEMAND HOME BEAUTY SERVICES AND ACCESSORIES PLATFORM\" is a bonafide record of work carried out by ANGELIN RAFALA. A (Register Number: U18GH24S0036) and HANIHA. R (Register Number: U18GH24S0007), students of the Department of Computer Science, in partial fulfillment of the requirements for the award of the Degree of Bachelor of Computer Applications during the academic year 2025–2026.");

  xml += body("The project has been examined and approved as it satisfies the academic requirements in respect of project work prescribed for the Degree.");

  xml += `<w:p><w:pPr><w:spacing w:before="720" w:after="120"/></w:pPr></w:p>`;

  xml += `<w:tbl>
  <w:tblPr><w:tblW w:w="9200" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
  <w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4600"/></w:tblGrid>
  <w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Mrs. CHITHRA AV</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="0" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:i/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:i/><w:sz w:val="22"/></w:rPr><w:t>Internal Guide</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Dept. of Computer Science</w:t></w:r></w:p>
    </w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Ms. VISMAYA</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:i/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:i/><w:sz w:val="22"/></w:rPr><w:t>Internal Guide</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Dept. of Computer Science</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
  </w:tbl>`;

  xml += `<w:p><w:pPr><w:spacing w:before="720" w:after="120"/></w:pPr></w:p>`;

  xml += `<w:tbl>
  <w:tblPr><w:tblW w:w="9200" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
  <w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4600"/></w:tblGrid>
  <w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Head of the Department</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Dept. of Computer Science</w:t></w:r></w:p>
    </w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Principal / Dean</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Institution Seal &amp; Signature</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
  </w:tbl>`;

  xml += `<w:p><w:pPr><w:spacing w:before="720" w:after="120"/></w:pPr></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="120" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="24"/></w:rPr><w:t>Name of the Examiners:</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>1. __________________________________&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;Signature: ______________________</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>2. __________________________________&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;Signature: ______________________</w:t></w:r></w:p>`;

  /* ------------------------------------------------------------------ *
   * 3. DECLARATION PAGE
   * ------------------------------------------------------------------ */
  xml += h1("DECLARATION", true);

  xml += body("We, ANGELIN RAFALA. A (Register Number: U18GH24S0036) and HANIHA. R (Register Number: U18GH24S0007), students of the Department of Computer Science, hereby declare that the project entitled \"BEAUTYNEST: AN ON-DEMAND HOME BEAUTY SERVICES AND ACCESSORIES PLATFORM\" submitted to Bengaluru City University in partial fulfillment of the requirements for the award of the Degree of Bachelor of Computer Applications, is an authentic record of original project work carried out by us under the supervision and guidance of Mrs. Chithra AV and Ms. Vismaya, Department of Computer Science.");

  xml += body("We further declare that this project work or any part thereof has not been submitted previously to this or any other university or institution for the award of any degree, diploma, fellowship, associateship, or other similar title.");

  xml += `<w:p><w:pPr><w:spacing w:before="720" w:after="120"/></w:pPr></w:p>`;

  xml += `<w:tbl>
  <w:tblPr><w:tblW w:w="9200" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
  <w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4600"/></w:tblGrid>
  <w:tr>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Place: Bengaluru</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="left"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="22"/></w:rPr><w:t>Date: October 2026</w:t></w:r></w:p>
    </w:tc>
    <w:tc><w:tcPr><w:tcW w:w="4600" w:type="dxa"/></w:tcPr>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>1. ANGELIN RAFALA. A</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>2. HANIHA. R</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
  </w:tbl>`;

  /* ------------------------------------------------------------------ *
   * 4. ACKNOWLEDGEMENT PAGE
   * ------------------------------------------------------------------ */
  xml += h1("ACKNOWLEDGEMENT", true);

  xml += body("The satisfaction that accompanies the successful completion of any task would be incomplete without expressing our deepest gratitude to the mentors and guides whose support, knowledge, and motivation made this endeavor possible.");

  xml += body("We take immense pleasure in expressing our heartfelt gratitude and sincere regards to our respected project guides, Mrs. CHITHRA AV and Ms. VISMAYA, Department of Computer Science, for their invaluable guidance, constructive critiques, technical insights, and continuous encouragement throughout every phase of the development of this project. Their keen attention to detail and unwavering support kept us inspired and focused.");

  xml += body("We extend our earnest gratitude to the Head of the Department, Department of Computer Science, for providing us with the necessary computing facilities, technological resources, and a stimulating academic environment to pursue this project.");

  xml += body("We express our profound respect and thanks to our respected Principal and Management for granting us permission to carry out this project work and for fostering an environment that champions student innovation and agentic software development.");

  xml += body("We are also deeply thankful to all the faculty members and technical staff of the Department of Computer Science who provided us with timely advice, technical assistance, and constructive feedback during laboratory sessions.");

  xml += body("Lastly, we owe our deepest gratitude to our beloved parents, family members, and dear friends for their unconditional love, moral support, patience, and encouragement throughout our academic journey. Their faith in our abilities was our greatest source of strength.");

  xml += `<w:p><w:pPr><w:spacing w:before="480" w:after="60"/></w:pPr></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="60" w:after="40"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>ANGELIN RAFALA. A (U18GH24S0036)</w:t></w:r></w:p>`;

  xml += `<w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="60"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>HANIHA. R (U18GH24S0007)</w:t></w:r></w:p>`;

  /* ------------------------------------------------------------------ *
   * 5. ABSTRACT PAGE
   * ------------------------------------------------------------------ */
  xml += `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="360" w:after="180"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr><w:br w:type="page"/><w:t>ABSTRACT</w:t></w:r></w:p>`;

  xml += body("BeautyNest is a web-based platform developed to provide convenient home-based beauty and styling services along with an online marketplace for beauty and fashion accessories. The main objective of this project is to connect customers with independent beauty professionals and simplify the process of discovering services, booking appointments, customizing beauty requirements, and purchasing related accessories through a single website.");

  xml += body("The platform provides services such as nail art, mehendi, and hairstyling. Customers can explore different designs through an online gallery, select suitable services, and upload reference images to request customized designs and quotations from service providers. BeautyNest also introduces special features such as Build Your Own Glam Package, which allows customers to combine services and accessories according to their preferences and budget, and GlamPass Group Booking, which helps organize beauty services for occasions such as weddings, parties, and festivals. Additional features include previous-look recreation, appointment management, and an accessories section for browsing and purchasing products such as earrings, bangles, hair accessories, and nail accessories.");

  xml += body("The system provides separate functionalities for customers, service providers, and administrators. Customers can manage their profiles, explore services, book appointments, and view their booking history. Service providers can display their services, manage availability, and respond to customer requests, while administrators can manage users, services, products, bookings, and orders.");

  xml += body("The website is developed using web technologies, including HTML5, CSS3, and JavaScript, with backend technologies supporting application logic and database operations. Node.js with native SQLite is used for database management, and DB Browser for SQLite is utilized to create, inspect, and manage the database during development and testing. The database maintains structured information required for the application's implemented functionalities.");

  xml += body("Overall, BeautyNest aims to improve the accessibility and convenience of home-based beauty services while providing independent beauty professionals with an opportunity to showcase their services and reach potential customers. The project demonstrates the practical application of web development, database management, appointment scheduling, and online service management. It can be enhanced in the future with features such as online payment integration, AI-based beauty recommendations, location-based service discovery, and mobile application support.");

  xml += `<w:p><w:pPr><w:spacing w:before="140" w:after="80"/><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:b/><w:sz w:val="22"/></w:rPr><w:t>Keywords: </w:t></w:r><w:r><w:rPr><w:rFonts w:ascii="Times New Roman"/><w:i/><w:sz w:val="22"/></w:rPr><w:t>On-Demand Beauty Services, Home Salon Booking, Node.js, SQLite, GlamPass, Split Payment, E-Commerce Accessories, Web Development, RESTful API.</w:t></w:r></w:p>`;

  /* ------------------------------------------------------------------ *
   * 6. TABLE OF CONTENTS
   * ------------------------------------------------------------------ */
  xml += h1("TABLE OF CONTENTS", true);

  const tocHeaders = ["Chapter / Section", "Title of the Section", "Page No."];
  const tocRows = [
    ["", "TITLE PAGE", "i"],
    ["", "CERTIFICATE OF ORIGINALITY", "ii"],
    ["", "DECLARATION", "iii"],
    ["", "ACKNOWLEDGEMENT", "iv"],
    ["", "ABSTRACT", "v"],
    ["", "LIST OF FIGURES", "vii"],
    ["", "LIST OF TABLES", "viii"],
    ["CHAPTER 1", "INTRODUCTION", "1"],
    ["1.1", "Project Description", "1"],
    ["1.1.1", "Introduction to the Project", "1"],
    ["1.1.2", "Problem Statement", "2"],
    ["1.1.3", "Objectives of the Project", "3"],
    ["1.1.4", "Scope of the Project", "4"],
    ["1.1.5", "Technologies Used", "5"],
    ["1.1.6", "Database Description", "6"],
    ["1.1.7", "Advantages of the Project", "6"],
    ["1.1.8", "Conclusion", "7"],
    ["CHAPTER 2", "LITERATURE SURVEY AND FEASIBILITY STUDY", "8"],
    ["2.1", "Existing and Proposed System", "8"],
    ["2.1.1", "Existing System", "8"],
    ["2.1.2", "Proposed System", "9"],
    ["2.1.3", "Comparison Between Existing and Proposed Systems", "11"],
    ["2.2", "Feasibility Study", "12"],
    ["2.2.1", "Technical Feasibility", "12"],
    ["2.2.2", "Economic Feasibility", "13"],
    ["2.2.3", "Operational Feasibility", "14"],
    ["2.2.4", "Schedule Feasibility", "15"],
    ["2.2.5", "Feasibility Study Conclusion", "16"],
    ["2.3", "Tools and Technologies Used", "16"],
    ["2.3.1", "HTML5 (HyperText Markup Language)", "16"],
    ["2.3.2", "CSS3 (Cascading Style Sheets)", "17"],
    ["2.3.3", "JavaScript (Vanilla ECMAScript)", "17"],
    ["2.3.4", "Node.js (Server Runtime)", "18"],
    ["2.3.5", "SQLite (Relational Database)", "18"],
    ["2.3.6", "DB Browser for SQLite", "19"],
    ["2.3.7", "Visual Studio Code IDE", "19"],
    ["2.3.8", "Modern Web Browsers", "20"],
    ["2.3.9", "SQL (Structured Query Language)", "20"],
    ["2.3.10", "Integration of Technologies", "21"],
    ["2.4", "Hardware and Software Requirements", "21"],
    ["2.4.1", "Hardware Requirements", "21"],
    ["2.4.2", "Software Requirements", "22"],
    ["2.4.3", "Requirement Summary", "23"],
    ["", "Chapter 2 Conclusion", "24"],
    ["CHAPTER 3", "SYSTEM REQUIREMENTS SPECIFICATION (SRS)", "25"],
    ["3.1", "Users and Actor Profiles", "25"],
    ["3.1.1", "Introduction", "25"],
    ["3.1.2", "Customer Profile", "25"],
    ["3.1.3", "Beauty Service Provider Profile", "26"],
    ["3.1.4", "Administrator Profile", "27"],
    ["3.1.5", "User Access and Responsibilities", "28"],
    ["3.1.6", "User Requirements", "28"],
    ["3.2", "Functional Requirements", "29"],
    ["3.2.1", "Introduction", "29"],
    ["3.2.2", "User Registration and Login Subsystem", "29"],
    ["3.2.3", "Customer Profile Management", "30"],
    ["3.2.4", "Beauty Service Management", "30"],
    ["3.2.5", "Design Gallery Subsystem", "31"],
    ["3.2.6", "Custom Design Requests and Quotations", "31"],
    ["3.2.7", "Appointment Booking Subsystem", "32"],
    ["3.2.8", "Build Your Own Glam Package Subsystem", "32"],
    ["3.2.9", "GlamPass Group Booking Subsystem", "33"],
    ["3.2.10", "Accessories and Order Management", "33"],
    ["3.2.11", "Previous Look Recreation", "34"],
    ["3.2.12", "Ratings, Reviews and Feedback", "34"],
    ["3.2.13", "Administrator Functions", "35"],
    ["3.2.14", "Database Operations", "35"],
    ["3.3", "Non-Functional Requirements", "36"],
    ["3.3.1", "Introduction", "36"],
    ["3.3.2", "Usability Requirements", "36"],
    ["3.3.3", "Performance Requirements", "37"],
    ["3.3.4", "Security and Privacy Requirements", "37"],
    ["3.3.5", "Reliability and Robustness", "38"],
    ["3.3.6", "Data Integrity", "38"],
    ["3.3.7", "Maintainability and Modularity", "39"],
    ["3.3.8", "Compatibility Requirements", "39"],
    ["3.3.9", "Scalability Requirements", "40"],
    ["3.3.10", "Availability and Uptime", "40"],
    ["3.3.11", "Portability Requirements", "41"],
    ["3.3.12", "Non-Functional Requirements Summary", "41"],
    ["", "Chapter 3 Conclusion", "42"],
    ["CHAPTER 4", "SYSTEM DESIGN AND MODELING", "43"],
    ["4.1", "System Perspective and Architecture", "43"],
    ["4.1.1", "Architectural Overview", "43"],
    ["4.1.2", "Multi-Tier Web Architecture", "43"],
    ["4.1.3", "System Architecture Diagram (Figure 4.1)", "44"],
    ["4.1.4", "System Operational Workflow", "45"],
    ["4.1.5", "Major Architectural Components", "45"],
    ["4.1.6", "Architectural Benefits", "46"],
    ["4.2", "Data Flow Modeling (DFDs)", "47"],
    ["4.2.1", "Context Diagram Introduction", "47"],
    ["4.2.2", "External Entities Interaction", "47"],
    ["4.2.3", "Context Diagram (Level 0 DFD - Figure 4.2)", "48"],
    ["4.2.4", "Level 1 DFD (System Decomposition - Figure 4.3)", "49"],
    ["4.2.5", "Level 2 DFD (Appointment Booking - Figure 4.4)", "50"],
    ["4.2.6", "Level 2 DFD (Custom Quotation - Figure 4.5)", "51"],
    ["4.2.7", "Level 2 DFD (Accessories Ordering - Figure 4.6)", "52"],
    ["4.3", "Entity-Relationship (ER) Modeling", "53"],
    ["4.3.1", "Conceptual Relational Schema", "53"],
    ["4.3.2", "Entity-Relationship Diagram (Figure 4.7)", "54"],
    ["4.3.3", "Cardinality and Multiplicity Analysis", "55"],
    ["4.4", "UML Behavioral and Structural Diagrams", "56"],
    ["4.4.1", "UML Use Case Diagram (Figure 4.8)", "56"],
    ["4.4.2", "System Class Diagram (Figure 4.9)", "57"],
    ["4.4.3", "Sequence Diagrams (Figures 4.10, 4.11, 4.12)", "58"],
    ["4.4.4", "Activity Diagrams (Figures 4.13, 4.14)", "60"],
    ["4.4.5", "State Machine Diagrams (Figures 4.15, 4.16)", "62"],
    ["4.5", "Database Design and Complete Data Dictionary", "64"],
    ["4.5.1", "Relational Database Specifications (Tables 4.1 - 4.22)", "64"],
    ["4.6", "User Interface Architecture & Navigation Flow (Figure 4.17)", "70"],
    ["", "Chapter 4 Conclusion", "71"],
    ["CHAPTER 5", "SYSTEM IMPLEMENTATION & MODULE SPECIFICATIONS", "72"],
    ["5.1", "Technical Stack & Architectural Implementation", "72"],
    ["5.2", "Core System Subsystems", "73"],
    ["5.2.1", "Node.js HTTP Server Pipeline (server.js)", "73"],
    ["5.2.2", "Cryptographic Authentication & Sessions (auth.js)", "74"],
    ["5.2.3", "Relational Database Access Layer (db.js)", "75"],
    ["5.2.4", "RESTful API Controller Engine (routes.js)", "76"],
    ["5.2.5", "Client-Side API Communication Layer (api.js)", "77"],
    ["5.2.6", "Frontend Interactive Logic (script.js)", "78"],
    ["5.3", "Functional Module Implementation Details", "79"],
    ["5.3.1", "Service Catalog and Design Gallery", "79"],
    ["5.3.2", "Custom Design and Quotation Subsystem", "80"],
    ["5.3.3", "Appointment Scheduling and Booking Engine", "80"],
    ["5.3.4", "Build Your Own Glam Package Subsystem", "81"],
    ["5.3.5", "GlamPass Group Booking and Split Payment", "81"],
    ["5.3.6", "Accessories Marketplace and Order Engine", "82"],
    ["5.3.7", "Loyalty Rewards and Gamification Subsystem", "83"],
    ["5.3.8", "Role-Based Portals (Customer, Provider, Admin)", "83"],
    ["", "Chapter 5 Conclusion", "84"],
    ["CHAPTER 6", "SOFTWARE TESTING AND QUALITY ASSURANCE", "85"],
    ["6.1", "Testing Objectives and Quality Assurance Strategy", "85"],
    ["6.2", "Testing Methodologies and Test Levels", "85"],
    ["6.2.1", "Unit Testing", "86"],
    ["6.2.2", "Integration Testing", "86"],
    ["6.2.3", "Functional and System Testing", "87"],
    ["6.2.4", "Security and Authentication Testing", "87"],
    ["6.2.5", "User Acceptance Testing (UAT)", "88"],
    ["6.3", "Comprehensive Test Cases and Execution Results (Table 6.1)", "89"],
    ["6.4", "Defect Tracking, Bug Resolution and Performance Tuning", "93"],
    ["", "Chapter 6 Conclusion", "94"],
    ["CHAPTER 7", "SYSTEM USER INTERFACE AND SCREENSHOTS WALKTHROUGH", "95"],
    ["7.1", "Visual Interface Presentation and Screen Walkthrough", "95"],
    ["7.1.1", "BeautyNest Brand Identity and Homepage", "95"],
    ["7.1.2", "User Authentication and Registration", "96"],
    ["7.1.3", "Beauty Services Catalog and Category Filters", "97"],
    ["7.1.4", "Nail Art & Mehendi Online Design Galleries", "98"],
    ["7.1.5", "Appointment Booking and Slot Scheduling", "99"],
    ["7.1.6", "Custom Design Reference Upload and Quotation", "100"],
    ["7.1.7", "Build Your Own Glam Package Builder", "101"],
    ["7.1.8", "GlamPass Group Booking and Split Payment", "102"],
    ["7.1.9", "Accessories Marketplace and Shopping Cart", "103"],
    ["7.1.10", "Order Checkout and Digital Beauty Receipt", "104"],
    ["7.1.11", "Customer Dashboard and Profile Management", "105"],
    ["7.1.12", "Provider Schedule Planner and Booking Manager", "106"],
    ["7.1.13", "Administrator Control Center", "107"],
    ["7.1.14", "Rewards Wheel and Gamification Utilities", "108"],
    ["", "Chapter 7 Conclusion", "109"],
    ["CHAPTER 8", "SOURCE CODE LISTINGS", "110"],
    ["8.1", "Production Backend Server (server.js)", "110"],
    ["8.2", "Cryptographic Authentication Engine (auth.js)", "113"],
    ["8.3", "Relational Database Schema & Seeding (db.js)", "116"],
    ["8.4", "RESTful API Controller Routes (routes.js)", "119"],
    ["8.5", "Frontend Client API Bridge (api.js)", "123"],
    ["8.6", "Frontend UI Application Logic (script.js)", "126"],
    ["CHAPTER 9", "CONCLUSION AND FUTURE ENHANCEMENTS", "130"],
    ["9.1", "Conclusion", "130"],
    ["9.2", "Key Achievements of the Project", "131"],
    ["9.3", "Limitations of the Current System", "131"],
    ["9.4", "Future Enhancements", "132"],
    ["", "REFERENCES AND BIBLIOGRAPHY", "134"],
    ["", "APPENDIX: USER MANUAL AND DEPLOYMENT GUIDE", "136"]
  ];

  xml += table(tocHeaders, tocRows, [1600, 6800, 1400]);

  /* ------------------------------------------------------------------ *
   * 7. LIST OF FIGURES
   * ------------------------------------------------------------------ */
  xml += h1("LIST OF FIGURES", true);

  const figHeaders = ["Figure No.", "Figure Title", "Page No."];
  const figRows = [
    ["Figure 4.1", "Multi-Tier Architecture of BeautyNest Platform", "44"],
    ["Figure 4.2", "Context Diagram (Level 0 DFD) of BeautyNest", "48"],
    ["Figure 4.3", "Level 1 Data Flow Diagram (System Decomposition)", "49"],
    ["Figure 4.4", "Level 2 DFD: Appointment Booking Subsystem", "50"],
    ["Figure 4.5", "Level 2 DFD: Custom Design & Quotation Negotiation", "51"],
    ["Figure 4.6", "Level 2 DFD: Accessories E-Commerce & Ordering", "52"],
    ["Figure 4.7", "Complete Entity-Relationship (ER) Diagram", "54"],
    ["Figure 4.8", "Complete UML Use Case Diagram", "56"],
    ["Figure 4.9", "UML System Class Diagram", "57"],
    ["Figure 4.10", "Sequence Diagram: Appointment Booking Flow", "58"],
    ["Figure 4.11", "Sequence Diagram: Custom Design & Quotation Flow", "59"],
    ["Figure 4.12", "Sequence Diagram: Accessories Cart & Checkout", "60"],
    ["Figure 4.13", "Activity Diagram: Customer Appointment Journey", "61"],
    ["Figure 4.14", "Activity Diagram: Accessories E-Commerce Journey", "62"],
    ["Figure 4.15", "State Machine Diagram: Booking Lifecycle", "63"],
    ["Figure 4.16", "State Machine Diagram: Order Lifecycle", "63"],
    ["Figure 4.17", "User Interface Navigation & Screen Hierarchy Architecture", "70"],
    ["Figure 7.1", "BeautyNest Brand Identity & Logo", "95"],
    ["Figure 7.2", "Nail Art Showcase and Design Portfolio", "98"],
    ["Figure 7.3", "Traditional and Arabic Mehendi Design Showcase", "98"],
    ["Figure 7.4", "Accessories Marketplace - Designer Earrings Collection", "103"],
    ["Figure 7.5", "Customer Loyalty Rewards & Gamification Wheel", "108"]
  ];
  xml += table(figHeaders, figRows, [1600, 6800, 1400]);

  /* ------------------------------------------------------------------ *
   * 8. LIST OF TABLES
   * ------------------------------------------------------------------ */
  xml += h1("LIST OF TABLES", true);

  const tblHeaders = ["Table No.", "Table Title", "Page No."];
  const tblRows = [
    ["Table 2.1", "Comparison Between Existing and Proposed Systems", "11"],
    ["Table 2.2", "Minimum Hardware Requirements", "22"],
    ["Table 2.3", "Software Requirements Specification", "23"],
    ["Table 3.1", "User Access Matrix and Responsibilities", "28"],
    ["Table 3.2", "Non-Functional Requirements Summary", "41"],
    ["Table 4.1", "Data Dictionary: users Table", "64"],
    ["Table 4.2", "Data Dictionary: sessions Table", "64"],
    ["Table 4.3", "Data Dictionary: services Table", "65"],
    ["Table 4.4", "Data Dictionary: providers Table", "65"],
    ["Table 4.5", "Data Dictionary: accessories Table", "66"],
    ["Table 4.6", "Data Dictionary: bookings Table", "67"],
    ["Table 4.7", "Data Dictionary: orders Table", "67"],
    ["Table 4.8", "Data Dictionary: order_items Table", "67"],
    ["Table 4.9", "Data Dictionary: cart_items & wishlist_items Tables", "68"],
    ["Table 4.10", "Data Dictionary: quotes Table", "68"],
    ["Table 4.11", "Data Dictionary: packages & passes Tables", "69"],
    ["Table 4.12", "Data Dictionary: service_areas, rewards & reviews Tables", "70"],
    ["Table 6.1", "Comprehensive System Test Cases and Execution Results", "89"],
    ["Table A.1", "Default Demo User Accounts for Evaluation", "136"]
  ];
  xml += table(tblHeaders, tblRows, [1600, 6800, 1400]);

  return xml;
}

module.exports = { getFrontMatterXml };

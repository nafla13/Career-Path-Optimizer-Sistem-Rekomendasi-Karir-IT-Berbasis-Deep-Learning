import { jsPDF } from 'jspdf'

// ── Palette (matches the HTML reference exactly) ────────────────────────────
const P = {
  pageBg:   [248, 250, 252],   // slate-50
  white:    [255, 255, 255],
  // glass card
  glassFill:[255, 255, 255],
  glassBdr: [255, 255, 255],
  shadow:   [219, 228, 240],
  // text
  txtDark:  [15,  23,  42],    // slate-900
  txtMid:   [51,  65,  85],    // slate-700
  txtSub:   [100, 116, 139],   // slate-500
  txtDim:   [148, 163, 184],   // slate-400
  // brand
  blue600:  [37,  99,  235],
  blue900:  [30,  58,  138],
  blue100:  [219, 234, 254],
  blue50:   [239, 246, 255],
  // score colours
  emerald:  [16,  185, 129],   // 90+
  emeraldLt:[209, 250, 229],
  emeraldTx:[4,   120, 87],
  blue:     [59,  130, 246],   // 70–89
  blueLt:   [219, 234, 254],
  blueTx:   [29,  78,  216],
  indigo:   [99,  102, 241],   // 60–69
  indigoLt: [224, 231, 255],
  indigoTx: [67,  56,  202],
  orange:   [251, 146, 60],    // 50–69
  orangeLt: [255, 237, 213],
  orangeTx: [194, 65,  12],
  slate:    [100, 116, 139],   // <50
  slateLt:  [241, 245, 249],
  slateTx:  [71,  85,  105],
  // blob colours (decorative)
  blobBlue: [147, 197, 253],
  blobIndigo:[165,180,252],
  blobTeal: [153, 246, 228],
}

const F = (doc, c) => doc.setFillColor(...c)
const D = (doc, c) => doc.setDrawColor(...c)
const T = (doc, c) => doc.setTextColor(...c)

// Score colour set by percentage 0–100
function col(score) {
  if (score >= 90) return { bar: P.emerald, lt: P.emeraldLt, tx: P.emeraldTx, rank: P.emeraldLt, rankTx: P.emeraldTx }
  if (score >= 70) return { bar: P.blue,    lt: P.blueLt,    tx: P.blueTx,    rank: P.blueLt,    rankTx: P.blueTx    }
  if (score >= 60) return { bar: P.indigo,  lt: P.indigoLt,  tx: P.indigoTx,  rank: P.indigoLt,  rankTx: P.indigoTx  }
  if (score >= 50) return { bar: P.orange,  lt: P.orangeLt,  tx: P.orangeTx,  rank: P.orangeLt,  rankTx: P.orangeTx  }
  return                  { bar: P.slate,   lt: P.slateLt,   tx: P.slateTx,   rank: P.slateLt,   rankTx: P.slateTx   }
}

// Glass panel card (white/45, border white/60, shadow)
function glassCard(doc, x, y, w, h, r = 12) {
  // shadow layer
  F(doc, P.shadow)
  doc.setGState(doc.GState({ opacity: 0.45 }))
  doc.roundedRect(x + 1, y + 1.5, w, h, r, r, 'F')
  doc.setGState(doc.GState({ opacity: 1 }))
  // white fill
  F(doc, P.white)
  doc.roundedRect(x, y, w, h, r, r, 'F')
  // glass tint
  F(doc, [235, 242, 255])
  doc.setGState(doc.GState({ opacity: 0.20 }))
  doc.roundedRect(x, y, w, h, r, r, 'F')
  doc.setGState(doc.GState({ opacity: 1 }))
  // border
  D(doc, [220, 230, 250])
  doc.setLineWidth(0.3)
  doc.roundedRect(x, y, w, h, r, r, 'S')
}

// Skill chip (glass-badge style: white/60, border white/80)
function chip(doc, x, y, label) {
  doc.setFontSize(7)
  doc.setFont('helvetica', 'normal')
  const tw = doc.getTextWidth(label)
  const w  = tw + 8
  F(doc, [255, 255, 255])
  doc.roundedRect(x, y, w, 5.5, 2.5, 2.5, 'F')
  D(doc, [186, 212, 255])
  doc.setLineWidth(0.25)
  doc.roundedRect(x, y, w, 5.5, 2.5, 2.5, 'S')
  T(doc, P.blue900)
  doc.text(label, x + 4, y + 3.9)
  return w + 3
}

export function downloadResultsAsPDF(results) {
  try {
    const doc   = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
    const pageW = doc.internal.pageSize.getWidth()
    const pageH = doc.internal.pageSize.getHeight()
    const M     = 14
    const inner = pageW - M * 2
    let y = 0

    // ═══════════════════════════════════════════════════════
    // PAGE BACKGROUND + BLOBS
    // ═══════════════════════════════════════════════════════
    F(doc, P.pageBg)
    doc.rect(0, 0, pageW, pageH, 'F')

    // blob top-left (blue)
    F(doc, P.blobBlue)
    doc.setGState(doc.GState({ opacity: 0.30 }))
    doc.circle(-10, -10, 55, 'F')
    // blob top-right (indigo)
    F(doc, P.blobIndigo)
    doc.circle(pageW + 10, 20, 45, 'F')
    // blob bottom-left (teal)
    F(doc, P.blobTeal)
    doc.circle(20, pageH + 10, 60, 'F')
    doc.setGState(doc.GState({ opacity: 1 }))

    y = 10

    // ═══════════════════════════════════════════════════════
    // HEADER CARD
    // ═══════════════════════════════════════════════════════
    glassCard(doc, M, y, inner, 18, 6)

    // CP box
    F(doc, P.blue600)
    doc.roundedRect(M + 5, y + 3, 12, 12, 2.5, 2.5, 'F')
    T(doc, P.white)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('CP', M + 11, y + 10.5, { align: 'center' })

    // brand name
    T(doc, P.blue900)
    doc.setFontSize(13)
    doc.setFont('helvetica', 'bold')
    doc.text('Career Path AI', M + 21, y + 11)

    // right label
    T(doc, P.txtSub)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.text('AI Career Analysis Report', pageW - M - 5, y + 11, { align: 'right' })

    y += 26

    // ═══════════════════════════════════════════════════════
    // TITLE CARD
    // ═══════════════════════════════════════════════════════
    glassCard(doc, M, y, inner, 24, 10)

    // left column: title + date
    T(doc, P.txtDark)
    doc.setFontSize(15)
    doc.setFont('helvetica', 'bold')
    doc.text('Career Analysis Results', M + 8, y + 10)

    T(doc, P.txtSub)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    const dateStr = new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })
    doc.text(`${dateStr}  ·  Model v2.0.7`, M + 8, y + 17)

    // right: confidence badge (emerald pill)
    const bw = 40
    const bx = pageW - M - 8 - bw
    const by = y + 7
    F(doc, P.emerald)
    doc.roundedRect(bx, by, bw, 10, 5, 5, 'F')
    // shadow below
    F(doc, P.emerald)
    doc.setGState(doc.GState({ opacity: 0.25 }))
    doc.roundedRect(bx + 1, by + 2, bw, 10, 5, 5, 'F')
    doc.setGState(doc.GState({ opacity: 1 }))
    F(doc, P.emerald)
    doc.roundedRect(bx, by, bw, 10, 5, 5, 'F')
    T(doc, P.white)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    const confPct = results.metrics?.avgQualityScore ?? 92
    doc.text(`Confidence ${confPct}%`, bx + bw / 2, by + 6.3, { align: 'center' })

    y += 32

    // ═══════════════════════════════════════════════════════
    // SECTION: TOP CAREER MATCHES
    // ═══════════════════════════════════════════════════════
    T(doc, P.blue600)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('TOP CAREER MATCHES', M, y)
    // underline
    D(doc, P.blue600)
    doc.setGState(doc.GState({ opacity: 0.5 }))
    doc.setLineWidth(0.5)
    doc.line(M, y + 1.8, M + 46, y + 1.8)
    doc.setGState(doc.GState({ opacity: 1 }))
    y += 8

    const careers = results.careers || []
    const ranks   = ['1st', '2nd', '3rd', '4th', '5th']

    careers.forEach((career, idx) => {
      if (y > 244) {
        doc.addPage()
        F(doc, P.pageBg); doc.rect(0, 0, pageW, pageH, 'F')
        // blobs on new page too
        F(doc, P.blobBlue)
        doc.setGState(doc.GState({ opacity: 0.30 }))
        doc.circle(-10, -10, 55, 'F')
        F(doc, P.blobTeal)
        doc.circle(20, pageH + 10, 60, 'F')
        doc.setGState(doc.GState({ opacity: 1 }))
        y = 16
      }

      const sc  = career.score || 0
      const c   = col(sc)
      const cardH = 32

      // glass card
      glassCard(doc, M, y, inner, cardH, 8)

      // LEFT COLOR BAR
      F(doc, c.bar)
      doc.roundedRect(M, y, 3.5, cardH, 2, 2, 'F')

      // RANK CIRCLE
      F(doc, c.rank)
      doc.circle(M + 14, y + cardH / 2, 7, 'F')
      T(doc, c.rankTx)
      doc.setFontSize(7.5)
      doc.setFont('helvetica', 'bold')
      doc.text(ranks[idx] || String(idx+1), M + 14, y + cardH/2 + 2.7, { align: 'center' })

      // TITLE + SCORE row
      T(doc, P.txtDark)
      doc.setFontSize(11)
      doc.setFont('helvetica', 'bold')
      doc.text(career.title || '', M + 24, y + 10)

      // score badge (right)
      F(doc, c.lt)
      doc.roundedRect(pageW - M - 5 - 20, y + 4, 20, 9, 3, 3, 'F')
      T(doc, c.tx)
      doc.setFontSize(9.5)
      doc.setFont('helvetica', 'bold')
      doc.text(`${sc}%`, pageW - M - 5 - 10, y + 10, { align: 'center' })

      // SKILL CHIPS row
      let chipX = M + 24
      ;(career.skills || []).forEach(skill => {
        const tw = doc.getTextWidth(skill) + 12
        if (chipX + tw > pageW - M - 28) return
        chipX += chip(doc, chipX, y + 14, skill)
      })

      // PROGRESS BAR
      const barX = M + 24
      const barW = inner - 32
      F(doc, [226, 232, 240])
      doc.setGState(doc.GState({ opacity: 0.6 }))
      doc.roundedRect(barX, y + cardH - 6, barW, 3, 1.5, 1.5, 'F')
      doc.setGState(doc.GState({ opacity: 1 }))
      if (sc > 0) {
        F(doc, c.bar)
        doc.roundedRect(barX, y + cardH - 6, barW * sc / 100, 3, 1.5, 1.5, 'F')
      }

      y += cardH + 5
    })

    y += 4

    // ═══════════════════════════════════════════════════════
    // SECTION: CAREER MATCH BREAKDOWN
    // ═══════════════════════════════════════════════════════
    if (y > 210) {
      doc.addPage()
      F(doc, P.pageBg); doc.rect(0, 0, pageW, pageH, 'F')
      F(doc, P.blobBlue)
      doc.setGState(doc.GState({ opacity: 0.30 }))
      doc.circle(-10, -10, 55, 'F')
      F(doc, P.blobTeal)
      doc.circle(20, pageH + 10, 60, 'F')
      doc.setGState(doc.GState({ opacity: 1 }))
      y = 16
    }

    T(doc, P.blue600)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('CAREER MATCH BREAKDOWN', M, y)
    D(doc, P.blue600)
    doc.setGState(doc.GState({ opacity: 0.5 }))
    doc.setLineWidth(0.5)
    doc.line(M, y + 1.8, M + 56, y + 1.8)
    doc.setGState(doc.GState({ opacity: 1 }))
    y += 8

    const skills  = results.skillDistribution || []
    const contH   = skills.length * 18 + 14
    glassCard(doc, M, y, inner, contH, 10)
    y += 8

    skills.forEach(skill => {
      if (y > 265) {
        doc.addPage()
        F(doc, P.pageBg); doc.rect(0, 0, pageW, pageH, 'F')
        y = 20
      }

      const sc = skill.score || 0
      const c  = col(sc)
      const barW = inner - 44

      // label left
      T(doc, P.txtMid)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal') // not bold like HTML "font-semibold"
      doc.text(skill.label || '', M + 6, y + 5.5)

      // bar middle
      F(doc, [226, 232, 240])
      doc.setGState(doc.GState({ opacity: 0.6 }))
      doc.roundedRect(M + 6, y + 8, barW, 3, 1.5, 1.5, 'F')
      doc.setGState(doc.GState({ opacity: 1 }))
      if (sc > 0) {
        F(doc, c.bar)
        doc.roundedRect(M + 6, y + 8, barW * sc / 100, 3, 1.5, 1.5, 'F')
      }

      // score badge right
      F(doc, c.lt)
      doc.roundedRect(M + 6 + barW + 5, y + 2, 18, 8, 2.5, 2.5, 'F')
      T(doc, c.tx)
      doc.setFontSize(8)
      doc.setFont('helvetica', 'bold')
      doc.text(`${sc}%`, M + 6 + barW + 14, y + 7, { align: 'center' })

      y += 18
    })

    y += 8

    // ═══════════════════════════════════════════════════════
    // FOOTER
    // ═══════════════════════════════════════════════════════
    const footY = pageH - 10
    D(doc, [203, 213, 225])
    doc.setLineWidth(0.2)
    doc.line(M, footY, pageW - M, footY)
    T(doc, P.txtDim)
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    doc.text(
      'Career Path AI  ·  careerpath.ai  ·  For personal use only  ·  ' +
      new Date().toLocaleDateString(),
      pageW / 2, footY + 4.5, { align: 'center' }
    )

    doc.save('career-path-analysis.pdf')

  } catch (err) {
    console.error('PDF generation failed:', err)
    alert('PDF generation failed: ' + err.message)
  }
}

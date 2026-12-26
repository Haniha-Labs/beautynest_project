Add-Type -AssemblyName System.Drawing

function New-Canvas {
    param([int]$width, [int]$height)
    $bmp = New-Object System.Drawing.Bitmap $width, $height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.Clear([System.Drawing.Color]::White)
    return @{ Bitmap = $bmp; Graphics = $g }
}

function Draw-RoundedBox {
    param($g, [int]$x, [int]$y, [int]$w, [int]$h, [int]$r, $fillBrush, $borderPen)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc($x, $y, $r*2, $r*2, 180, 90)
    $path.AddArc($x + $w - $r*2, $y, $r*2, $r*2, 270, 90)
    $path.AddArc($x + $w - $r*2, $y + $h - $r*2, $r*2, $r*2, 0, 90)
    $path.AddArc($x, $y + $h - $r*2, $r*2, $r*2, 90, 90)
    $path.CloseFigure()
    if ($fillBrush) { $g.FillPath($fillBrush, $path) }
    if ($borderPen) { $g.DrawPath($borderPen, $path) }
    $path.Dispose()
}

function Draw-Arrow {
    param($g, [int]$x1, [int]$y1, [int]$x2, [int]$y2, $pen)
    $oldCap = $pen.CustomEndCap
    $cap = New-Object System.Drawing.Drawing2D.AdjustableArrowCap 5, 5, $true
    $pen.CustomEndCap = $cap
    $g.DrawLine($pen, $x1, $y1, $x2, $y2)
    $pen.CustomEndCap = $oldCap
}

$destDir = "report_build/word/media"
if (!(Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }

# ==========================================
# 1. Figure 4.2: Context Diagram (Level 0 DFD)
# ==========================================
$c = New-Canvas 1200 750
$g = $c.Graphics

# Colors
$primaryPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(214, 51, 132), 2)
$entityPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(44, 62, 80), 2)
$arrowPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(52, 73, 94), 2)
$procFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(253, 242, 248))
$custFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(238, 242, 255))
$provFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 253, 244))
$adminFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(254, 243, 199))
$textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(30, 41, 59))
$titleFont = New-Object System.Drawing.Font('Arial', 14, [System.Drawing.FontStyle]::Bold)
$headFont = New-Object System.Drawing.Font('Arial', 11, [System.Drawing.FontStyle]::Bold)
$bodyFont = New-Object System.Drawing.Font('Arial', 9)
$sfCenter = New-Object System.Drawing.StringFormat
$sfCenter.Alignment = [System.Drawing.StringAlignment]::Center
$sfCenter.LineAlignment = [System.Drawing.StringAlignment]::Center

# Center Circle: Process 0.0 BeautyNest
$g.FillEllipse($procFill, 450, 260, 300, 220)
$g.DrawEllipse($primaryPen, 450, 260, 300, 220)
$g.DrawString("0.0`nBEAUTYNEST PLATFORM`n(Central System)", $titleFont, $textBrush, (New-Object System.Drawing.RectangleF 460, 320, 280, 100), $sfCenter)

# Entity 1: Customer (Left)
Draw-RoundedBox $g 50 180 260 160 10 $custFill $entityPen
$g.DrawString("CUSTOMER", $headFont, $textBrush, (New-Object System.Drawing.RectangleF 60, 195, 240, 25), $sfCenter)
$custText = "• Profile & Registration`n• Service Booking Request`n• Custom Design Reference`n• GlamPass & Package Selections`n• Accessory Orders & Reviews"
$g.DrawString($custText, $bodyFont, $textBrush, 65, 225)

# Entity 2: Beauty Service Provider (Right)
Draw-RoundedBox $g 890 180 260 160 10 $provFill $entityPen
$g.DrawString("SERVICE PROVIDER", $headFont, $textBrush, (New-Object System.Drawing.RectangleF 900, 195, 240, 25), $sfCenter)
$provText = "• Professional Profile`n• Services Offered & Pricing`n• Availability Calendar Slots`n• Custom Quotations`n• Booking Acceptance / Updates"
$g.DrawString($provText, $bodyFont, $textBrush, 905, 225)

# Entity 3: Administrator (Bottom)
Draw-RoundedBox $g 470 550 260 140 10 $adminFill $entityPen
$g.DrawString("ADMINISTRATOR", $headFont, $textBrush, (New-Object System.Drawing.RectangleF 480, 560, 240, 25), $sfCenter)
$adminText = "• Provider Verification / Approvals`n• Service & Stock Management`n• Order & Booking Monitoring`n• Analytics & User Moderation"
$g.DrawString($adminText, $bodyFont, $textBrush, 485, 590)

# Arrows between Customer and Central System
Draw-Arrow $g 310 240 450 310 $arrowPen
$g.DrawString("Bookings, Custom Quotes, Orders", $bodyFont, $textBrush, 280, 255)

Draw-Arrow $g 450 380 310 300 $arrowPen
$g.DrawString("Confirmations, Catalog, Receipts", $bodyFont, $textBrush, 275, 345)

# Arrows between Provider and Central System
Draw-Arrow $g 890 240 750 310 $arrowPen
$g.DrawString("Quotations, Schedule, Status", $bodyFont, $textBrush, 760, 255)

Draw-Arrow $g 750 380 890 300 $arrowPen
$g.DrawString("Booking Requests, Notifications", $bodyFont, $textBrush, 760, 345)

# Arrows between Admin and Central System
Draw-Arrow $g 560 550 560 480 $arrowPen
$g.DrawString("Approvals, Settings", $bodyFont, $textBrush, 420, 505)

Draw-Arrow $g 640 480 640 550 $arrowPen
$g.DrawString("Reports, Summary", $bodyFont, $textBrush, 650, 505)

$c.Bitmap.Save("$destDir/figure_4_2_context.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$c.Bitmap.Dispose()
Write-Output "Generated figure_4_2_context.png"

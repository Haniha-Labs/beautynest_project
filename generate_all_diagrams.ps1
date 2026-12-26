Add-Type -AssemblyName System.Drawing

$destDir = "report_build/word/media"
if (!(Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }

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

function Draw-ArrowLine {
    param($g, [int]$x1, [int]$y1, [int]$x2, [int]$y2, $color, [int]$thickness = 2)
    $pen = New-Object System.Drawing.Pen($color, $thickness)
    $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::ArrowAnchor
    $g.DrawLine($pen, $x1, $y1, $x2, $y2)
    $pen.Dispose()
}

function Draw-DataStore {
    param($g, [int]$x, [int]$y, [int]$w, [int]$h, [string]$id, [string]$name, $fill, $pen, $font, $textBrush)
    $g.FillRectangle($fill, $x, $y, $w, $h)
    $g.DrawLine($pen, $x, $y, $x + $w, $y)
    $g.DrawLine($pen, $x, $y + $h, $x + $w, $y + $h)
    $g.DrawLine($pen, $x + 40, $y, $x + 40, $y + $h)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($id, $font, $textBrush, (New-Object System.Drawing.RectangleF $x, $y, 40, $h), $sf)
    $sf2 = New-Object System.Drawing.StringFormat
    $sf2.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($name, $font, $textBrush, (New-Object System.Drawing.RectangleF ($x + 45), $y, ($w - 45), $h), $sf2)
}

# Common Brushes & Pens
$pinkPrimary = [System.Drawing.Color]::FromArgb(214, 51, 132)
$darkBlue = [System.Drawing.Color]::FromArgb(30, 58, 138)
$textDark = [System.Drawing.Color]::FromArgb(15, 23, 42)
$grayBorder = [System.Drawing.Color]::FromArgb(148, 163, 184)
$arrowColor = [System.Drawing.Color]::FromArgb(71, 85, 105)

$fontTitle = New-Object System.Drawing.Font('Arial', 14, [System.Drawing.FontStyle]::Bold)
$fontHead = New-Object System.Drawing.Font('Arial', 10, [System.Drawing.FontStyle]::Bold)
$fontBody = New-Object System.Drawing.Font('Arial', 8.5)
$fontSmall = New-Object System.Drawing.Font('Arial', 8)
$fontCode = New-Object System.Drawing.Font('Consolas', 8)

$brushText = New-Object System.Drawing.SolidBrush($textDark)
$penBorder = New-Object System.Drawing.Pen($grayBorder, 1.5)
$penPrimary = New-Object System.Drawing.Pen($pinkPrimary, 2)
$penDark = New-Object System.Drawing.Pen($darkBlue, 2)

$fillBlueLight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(239, 246, 255))
$fillPinkLight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(253, 242, 248))
$fillGreenLight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 253, 244))
$fillAmberLight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(254, 243, 199))
$fillPurpleLight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(243, 232, 255))
$fillStore = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(241, 245, 249))

$sfCenter = New-Object System.Drawing.StringFormat
$sfCenter.Alignment = [System.Drawing.StringAlignment]::Center
$sfCenter.LineAlignment = [System.Drawing.StringAlignment]::Center

# ==========================================
# 2. Figure 4.3: Level 1 DFD (Decomposition)
# ==========================================
$c = New-Canvas 1300 850
$g = $c.Graphics

# Title
$g.DrawString("FIGURE 4.3: LEVEL 1 DATA FLOW DIAGRAM (SYSTEM DECOMPOSITION)", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1200, 30), $sfCenter)

# External Entities
Draw-RoundedBox $g 50 150 160 120 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER`nENTITY", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 190, 160, 40), $sfCenter)

Draw-RoundedBox $g 1090 150 160 120 8 $fillGreenLight $penDark
$g.DrawString("SERVICE`nPROVIDER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1090, 190, 160, 40), $sfCenter)

Draw-RoundedBox $g 570 700 160 100 8 $fillAmberLight $penDark
$g.DrawString("ADMINISTRATOR", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 570, 735, 160, 30), $sfCenter)

# Processes
$procW = 200; $procH = 65
# 1.0 Auth
$g.FillEllipse($fillPinkLight, 300, 100, $procW, $procH)
$g.DrawEllipse($penPrimary, 300, 100, $procW, $procH)
$g.DrawString("1.0 Authenticate &`nProfile Management", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 300, 100, $procW, $procH), $sfCenter)

# 2.0 Catalog
$g.FillEllipse($fillPinkLight, 300, 220, $procW, $procH)
$g.DrawEllipse($penPrimary, 300, 220, $procW, $procH)
$g.DrawString("2.0 Service & Design`nGallery Browsing", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 300, 220, $procW, $procH), $sfCenter)

# 3.0 Custom Quote
$g.FillEllipse($fillPinkLight, 300, 340, $procW, $procH)
$g.DrawEllipse($penPrimary, 300, 340, $procW, $procH)
$g.DrawString("3.0 Custom Design &`nQuotation Negotiation", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 300, 340, $procW, $procH), $sfCenter)

# 4.0 Booking Engine
$g.FillEllipse($fillPinkLight, 300, 460, $procW, $procH)
$g.DrawEllipse($penPrimary, 300, 460, $procW, $procH)
$g.DrawString("4.0 Appointment Booking`n& Slot Scheduling", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 300, 460, $procW, $procH), $sfCenter)

# 5.0 Glam Package & Pass
$g.FillEllipse($fillPinkLight, 800, 100, $procW, $procH)
$g.DrawEllipse($penPrimary, 800, 100, $procW, $procH)
$g.DrawString("5.0 Glam Package Builder`n& GlamPass Booking", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 800, 100, $procW, $procH), $sfCenter)

# 6.0 E-Commerce Orders
$g.FillEllipse($fillPinkLight, 800, 220, $procW, $procH)
$g.DrawEllipse($penPrimary, 800, 220, $procW, $procH)
$g.DrawString("6.0 Accessories Cart &`nOrder Checkout", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 800, 220, $procW, $procH), $sfCenter)

# 7.0 Reviews & Rewards
$g.FillEllipse($fillPinkLight, 800, 340, $procW, $procH)
$g.DrawEllipse($penPrimary, 800, 340, $procW, $procH)
$g.DrawString("7.0 Customer Reviews &`nLoyalty Rewards", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 800, 340, $procW, $procH), $sfCenter)

# 8.0 Admin Management
$g.FillEllipse($fillPinkLight, 800, 460, $procW, $procH)
$g.DrawEllipse($penPrimary, 800, 460, $procW, $procH)
$g.DrawString("8.0 System Administration`n& Provider Verification", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 800, 460, $procW, $procH), $sfCenter)

# Central Data Stores
Draw-DataStore $g 550 110 200 40 "D1" "users & sessions" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 190 200 40 "D2" "services & designs" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 270 200 40 "D3" "providers & schedules" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 350 200 40 "D4" "bookings & packages" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 430 200 40 "D5" "quotes & swaps" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 510 200 40 "D6" "accessories & orders" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 550 590 200 40 "D7" "reviews & rewards" $fillStore $penBorder $fontSmall $brushText

# Key Flows
Draw-ArrowLine $g 210 180 300 135 $arrowColor
Draw-ArrowLine $g 210 210 300 250 $arrowColor
Draw-ArrowLine $g 210 240 300 370 $arrowColor
Draw-ArrowLine $g 210 260 300 490 $arrowColor

Draw-ArrowLine $g 500 135 550 130 $arrowColor
Draw-ArrowLine $g 500 255 550 210 $arrowColor
Draw-ArrowLine $g 500 375 550 450 $arrowColor
Draw-ArrowLine $g 500 495 550 370 $arrowColor

Draw-ArrowLine $g 750 130 800 135 $arrowColor
Draw-ArrowLine $g 750 530 800 255 $arrowColor
Draw-ArrowLine $g 750 610 800 375 $arrowColor

Draw-ArrowLine $g 1000 135 1090 180 $arrowColor
Draw-ArrowLine $g 1000 255 1090 210 $arrowColor
Draw-ArrowLine $g 1090 240 1000 495 $arrowColor

Draw-ArrowLine $g 650 700 800 500 $arrowColor
Draw-ArrowLine $g 650 630 650 700 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_3_dfd1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_3_dfd1.png"

# ==========================================
# 3. Figure 4.4: Level 2 DFD (Appointment Booking)
# ==========================================
$c = New-Canvas 1200 650
$g = $c.Graphics
$g.DrawString("FIGURE 4.4: LEVEL 2 DFD - APPOINTMENT BOOKING SUBSYSTEM", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

Draw-RoundedBox $g 50 250 140 100 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 285, 140, 30), $sfCenter)

Draw-RoundedBox $g 1010 250 140 100 8 $fillGreenLight $penDark
$g.DrawString("SERVICE`nPROVIDER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1010, 285, 140, 30), $sfCenter)

# Sub-processes
$subP = @(
    @{ Id="4.1"; T="Select Service`n& Professional"; X=240; Y=120 },
    @{ Id="4.2"; T="Verify Date/Time`n& Availability"; X=430; Y=260 },
    @{ Id="4.3"; T="Validate Service Area`nPincode & Address"; X=620; Y=120 },
    @{ Id="4.4"; T="Compute Pricing &`nGenerate Booking Code"; X=810; Y=260 }
)
foreach ($sp in $subP) {
    $g.FillEllipse($fillPinkLight, $sp.X, $sp.Y, 150, 80)
    $g.DrawEllipse($penPrimary, $sp.X, $sp.Y, 150, 80)
    $g.DrawString($sp.Id + "`n" + $sp.T, $fontHead, $brushText, (New-Object System.Drawing.RectangleF $sp.X, $sp.Y, 150, 80), $sfCenter)
}

# Stores
Draw-DataStore $g 320 460 160 40 "D2" "services" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 520 460 160 40 "D3" "providers" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 720 460 160 40 "D4" "bookings" $fillStore $penBorder $fontSmall $brushText

# Arrows
Draw-ArrowLine $g 190 280 245 180 $arrowColor
Draw-ArrowLine $g 390 160 435 270 $arrowColor
Draw-ArrowLine $g 580 300 625 180 $arrowColor
Draw-ArrowLine $g 770 160 815 270 $arrowColor
Draw-ArrowLine $g 960 300 1010 300 $arrowColor

Draw-ArrowLine $g 315 200 370 460 $arrowColor
Draw-ArrowLine $g 505 340 570 460 $arrowColor
Draw-ArrowLine $g 885 340 800 460 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_4_dfd2_booking.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_4_dfd2_booking.png"

# ==========================================
# 4. Figure 4.5: Level 2 DFD (Custom Quotation)
# ==========================================
$c = New-Canvas 1200 650
$g = $c.Graphics
$g.DrawString("FIGURE 4.5: LEVEL 2 DFD - CUSTOM DESIGN & QUOTATION SUBSYSTEM", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

Draw-RoundedBox $g 50 250 140 100 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 285, 140, 30), $sfCenter)

Draw-RoundedBox $g 1010 250 140 100 8 $fillGreenLight $penDark
$g.DrawString("SERVICE`nPROVIDER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1010, 285, 140, 30), $sfCenter)

# Sub-processes
$subQ = @(
    @{ Id="3.1"; T="Upload Reference Image`n& Custom Notes"; X=240; Y=140 },
    @{ Id="3.2"; T="Record Quote Request`n& Notify Provider"; X=440; Y=300 },
    @{ Id="3.3"; T="Review Request & Submit`nProvider Quotation"; X=640; Y=140 },
    @{ Id="3.4"; T="Customer Review, Accept`n& Booking Conversion"; X=830; Y=300 }
)
foreach ($sp in $subQ) {
    $g.FillEllipse($fillPinkLight, $sp.X, $sp.Y, 160, 80)
    $g.DrawEllipse($penPrimary, $sp.X, $sp.Y, 160, 80)
    $g.DrawString($sp.Id + "`n" + $sp.T, $fontHead, $brushText, (New-Object System.Drawing.RectangleF $sp.X, $sp.Y, 160, 80), $sfCenter)
}

Draw-DataStore $g 400 490 180 40 "D5" "quotes" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 700 490 180 40 "D4" "bookings" $fillStore $penBorder $fontSmall $brushText

Draw-ArrowLine $g 190 280 245 190 $arrowColor
Draw-ArrowLine $g 400 180 450 310 $arrowColor
Draw-ArrowLine $g 600 320 650 190 $arrowColor
Draw-ArrowLine $g 800 180 840 310 $arrowColor
Draw-ArrowLine $g 840 300 190 320 $arrowColor
Draw-ArrowLine $g 990 340 1010 300 $arrowColor

Draw-ArrowLine $g 520 380 490 490 $arrowColor
Draw-ArrowLine $g 910 380 790 490 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_5_dfd2_quote.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_5_dfd2_quote.png"

# ==========================================
# 5. Figure 4.6: Level 2 DFD (Accessories Order)
# ==========================================
$c = New-Canvas 1200 650
$g = $c.Graphics
$g.DrawString("FIGURE 4.6: LEVEL 2 DFD - ACCESSORIES E-COMMERCE & ORDER SUBSYSTEM", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

Draw-RoundedBox $g 50 250 140 100 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 285, 140, 30), $sfCenter)

Draw-RoundedBox $g 1010 250 140 100 8 $fillAmberLight $penDark
$g.DrawString("ADMIN /`nINVENTORY", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1010, 285, 140, 30), $sfCenter)

$subO = @(
    @{ Id="6.1"; T="Browse Catalog &`nStock Verification"; X=240; Y=130 },
    @{ Id="6.2"; T="Manage Cart Items`n& Quantity Update"; X=430; Y=270 },
    @{ Id="6.3"; T="Enter Delivery Info &`nSplit / Card Payment"; X=630; Y=130 },
    @{ Id="6.4"; T="Confirm Order, Deduct`nStock & Generate Receipt"; X=820; Y=270 }
)
foreach ($sp in $subO) {
    $g.FillEllipse($fillPinkLight, $sp.X, $sp.Y, 160, 80)
    $g.DrawEllipse($penPrimary, $sp.X, $sp.Y, 160, 80)
    $g.DrawString($sp.Id + "`n" + $sp.T, $fontHead, $brushText, (New-Object System.Drawing.RectangleF $sp.X, $sp.Y, 160, 80), $sfCenter)
}

Draw-DataStore $g 320 480 160 40 "D6a" "accessories" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 520 480 160 40 "D6b" "cart_items" $fillStore $penBorder $fontSmall $brushText
Draw-DataStore $g 720 480 160 40 "D6c" "orders & items" $fillStore $penBorder $fontSmall $brushText

Draw-ArrowLine $g 190 280 245 180 $arrowColor
Draw-ArrowLine $g 400 170 440 280 $arrowColor
Draw-ArrowLine $g 590 310 640 180 $arrowColor
Draw-ArrowLine $g 790 170 830 280 $arrowColor
Draw-ArrowLine $g 980 310 1010 300 $arrowColor

Draw-ArrowLine $g 320 210 380 480 $arrowColor
Draw-ArrowLine $g 510 350 580 480 $arrowColor
Draw-ArrowLine $g 900 350 800 480 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_6_dfd2_order.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_6_dfd2_order.png"

# ==========================================
# 6. Figure 4.7: Entity-Relationship (ER) Diagram
# ==========================================
$c = New-Canvas 1400 950
$g = $c.Graphics
$g.DrawString("FIGURE 4.7: ENTITY-RELATIONSHIP (ER) DIAGRAM OF BEAUTYNEST", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1300, 30), $sfCenter)

function Draw-EREntity {
    param($g, [int]$x, [int]$y, [int]$w, [string]$name, [string[]]$attrs, $fill, $pen, $fontH, $fontA, $brush)
    $h = 30 + ($attrs.Length * 18)
    Draw-RoundedBox $g $x $y $w $h 6 $fill $pen
    $g.DrawLine($pen, $x, $y + 26, $x + $w, $y + 26)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($name, $fontH, $brush, (New-Object System.Drawing.RectangleF $x, ($y + 5), $w, 20), $sf)
    $curY = $y + 30
    foreach ($a in $attrs) {
        $g.DrawString($a, $fontA, $brush, ($x + 8), $curY)
        $curY += 18
    }
}

# Entities
Draw-EREntity $g 50 80 180 "USERS" @("PK: id (INTEGER)", "name (TEXT)", "email (TEXT, UNIQUE)", "phone (TEXT)", "password_hash (TEXT)", "role (customer/provider/admin)", "approval_status (TEXT)", "points (INTEGER)", "address, city, pincode") $fillBlueLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 290 80 170 "SESSIONS" @("PK: token (TEXT)", "FK: user_id (INTEGER)", "created_at (TEXT)", "expires_at (TEXT)") $fillPurpleLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 520 80 180 "SERVICES" @("PK: id (INTEGER)", "name (TEXT)", "category (TEXT)", "price (INTEGER)", "description (TEXT)", "image (TEXT)") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-EREntity $g 760 80 180 "PROVIDERS" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "name (TEXT)", "specialty (TEXT)", "experience_years (INT)", "rating (REAL)", "available (INTEGER)") $fillGreenLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 1000 80 180 "ACCESSORIES" @("PK: id (INTEGER)", "name (TEXT)", "category (TEXT)", "price (INTEGER)", "description (TEXT)", "stock (INTEGER)", "image (TEXT)") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 50 360 190 "BOOKINGS" @("PK: id (INTEGER)", "code (TEXT, UNIQUE)", "FK: user_id (INTEGER)", "name, phone", "service (TEXT)", "professional (TEXT)", "date, time (TEXT)", "payment, address", "price, status") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-EREntity $g 300 360 180 "QUOTES" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "service (TEXT)", "request (TEXT)", "budget (INTEGER)", "provider_quote (INT)", "status (TEXT)") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-EREntity $g 540 360 170 "PACKAGES" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "name (TEXT)", "items (TEXT)", "total (INTEGER)", "status (TEXT)") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-EREntity $g 770 360 170 "ORDERS" @("PK: id (INTEGER)", "code (TEXT, UNIQUE)", "FK: user_id (INTEGER)", "name, phone, address", "city, pincode", "total (INTEGER)", "status (TEXT)") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 1000 360 180 "ORDER_ITEMS" @("PK: id (INTEGER)", "FK: order_id (INTEGER)", "name (TEXT)", "price (INTEGER)", "quantity (INTEGER)") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 50 630 180 "REVIEWS" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "name (TEXT)", "service (TEXT)", "rating (INTEGER)", "review (TEXT)") $fillBlueLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 290 630 180 "REWARDS" @("PK: id (TEXT)", "title (TEXT)", "description (TEXT)", "cost (INTEGER)", "icon (TEXT)", "active (INTEGER)") $fillGreenLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 530 630 180 "REWARD_REDEMPTIONS" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "reward_id (TEXT)", "title (TEXT)", "cost (INTEGER)", "status (TEXT)") $fillGreenLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 770 630 170 "CART_ITEMS" @("PK: id (INTEGER)", "FK: user_id (INTEGER)", "accessory_id (INTEGER)", "name (TEXT)", "price (INTEGER)", "quantity (INTEGER)") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-EREntity $g 1000 630 180 "SERVICE_AREAS" @("PK: pincode (TEXT)", "area (TEXT)", "available (INTEGER)") $fillPurpleLight $penDark $fontHead $fontCode $brushText

# Relationship Lines with Cardinalities
$penRel = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(100, 116, 139), 1.5)
$fontCard = New-Object System.Drawing.Font('Arial', 8, [System.Drawing.FontStyle]::Bold)

# Users -> Sessions (1 : N)
$g.DrawLine($penRel, 230, 130, 290, 130)
$g.DrawString("1", $fontCard, $brushText, 235, 115)
$g.DrawString("N", $fontCard, $brushText, 275, 115)

# Users -> Bookings (1 : N)
$g.DrawLine($penRel, 140, 280, 140, 360)
$g.DrawString("1", $fontCard, $brushText, 145, 290)
$g.DrawString("N", $fontCard, $brushText, 145, 340)

# Users -> Quotes (1 : N)
$g.DrawLine($penRel, 230, 260, 300, 400)
$g.DrawString("1", $fontCard, $brushText, 240, 270)
$g.DrawString("N", $fontCard, $brushText, 290, 380)

# Users -> Orders (1 : N)
$g.DrawLine($penRel, 230, 220, 770, 420)
$g.DrawString("1", $fontCard, $brushText, 250, 220)
$g.DrawString("N", $fontCard, $brushText, 750, 410)

# Orders -> Order Items (1 : N)
$g.DrawLine($penRel, 940, 420, 1000, 420)
$g.DrawString("1", $fontCard, $brushText, 945, 405)
$g.DrawString("N", $fontCard, $brushText, 985, 405)

# Users -> Cart Items (1 : N)
$g.DrawLine($penRel, 140, 560, 770, 700)
$g.DrawString("1", $fontCard, $brushText, 150, 570)
$g.DrawString("N", $fontCard, $brushText, 750, 690)

# Users -> Reviews (1 : N)
$g.DrawLine($penRel, 140, 560, 140, 630)
$g.DrawString("1", $fontCard, $brushText, 145, 570)
$g.DrawString("N", $fontCard, $brushText, 145, 610)

$c.Bitmap.Save("$destDir/figure_4_7_er.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_7_er.png"

# ==========================================
# 7. Figure 4.8: UML Use Case Diagram
# ==========================================
$c = New-Canvas 1300 850
$g = $c.Graphics
$g.DrawString("FIGURE 4.8: COMPLETE UML USE CASE DIAGRAM OF BEAUTYNEST", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1200, 30), $sfCenter)

# System Boundary
Draw-RoundedBox $g 260 70 780 750 12 (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(248, 250, 252))) $penDark
$g.DrawString("BeautyNest Web Application System Boundary", $fontHead, $brushText, 280, 85)

# Actor: Customer (Left)
Draw-RoundedBox $g 50 300 150 140 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER`n(Registered User)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 345, 150, 40), $sfCenter)

# Actor: Provider (Right)
Draw-RoundedBox $g 1100 200 150 140 8 $fillGreenLight $penDark
$g.DrawString("SERVICE`nPROVIDER", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1100, 245, 150, 40), $sfCenter)

# Actor: Admin (Right Bottom)
Draw-RoundedBox $g 1100 520 150 140 8 $fillAmberLight $penDark
$g.DrawString("ADMINISTRATOR", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1100, 565, 150, 40), $sfCenter)

# Use Cases (Ovals)
$useCases = @(
    @{ T="Register & Authenticate Account"; X=320; Y=120 },
    @{ T="Browse Services & Design Gallery"; X=560; Y=120 },
    @{ T="Upload Custom Design & Request Quote"; X=320; Y=210 },
    @{ T="Book Home Beauty Appointment"; X=560; Y=210 },
    @{ T="Build Glam Package & Passes"; X=320; Y=300 },
    @{ T="Manage Cart & Purchase Accessories"; X=560; Y=300 },
    @{ T="Split Group Payment (GlamPass)"; X=320; Y=390 },
    @{ T="Track Orders & Recreate Looks"; X=560; Y=390 },
    @{ T="Submit Reviews & Redeem Points"; X=320; Y=480 },
    @{ T="Set Availability & Schedule"; X=760; Y=190 },
    @{ T="Review Requests & Send Quotation"; X=760; Y=270 },
    @{ T="Accept / Reject Bookings"; X=760; Y=350 },
    @{ T="Approve / Reject Provider Accounts"; X=760; Y=490 },
    @{ T="Manage Inventory & Services"; X=760; Y=570 },
    @{ T="Monitor Orders & View Analytics"; X=760; Y=650 },
    @{ T="Manage User Roles & Moderation"; X=450; Y=660 }
)

$penUC = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(214, 51, 132), 1.5)
$fillUC = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 242))

foreach ($uc in $useCases) {
    $g.FillEllipse($fillUC, $uc.X, $uc.Y, 210, 50)
    $g.DrawEllipse($penUC, $uc.X, $uc.Y, 210, 50)
    $g.DrawString($uc.T, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF $uc.X, $uc.Y, 210, 50), $sfCenter)
}

# Lines from Customer
$penActor = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(71, 85, 105), 1.2)
for ($i=0; $i -lt 9; $i++) {
    $uc = $useCases[$i]
    $g.DrawLine($penActor, 200, 360, $uc.X, ($uc.Y + 25))
}

# Lines from Provider
for ($i=9; $i -lt 12; $i++) {
    $uc = $useCases[$i]
    $g.DrawLine($penActor, 1100, 270, ($uc.X + 210), ($uc.Y + 25))
}
# Provider also uses Register/Login
$g.DrawLine($penActor, 1100, 270, ($useCases[0].X + 210), ($useCases[0].Y + 25))

# Lines from Admin
for ($i=12; $i -lt 16; $i++) {
    $uc = $useCases[$i]
    $g.DrawLine($penActor, 1100, 590, ($uc.X + 210), ($uc.Y + 25))
}

$c.Bitmap.Save("$destDir/figure_4_8_usecase.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_8_usecase.png"

# ==========================================
# 8. Figure 4.9: UML Class Diagram
# ==========================================
$c = New-Canvas 1300 850
$g = $c.Graphics
$g.DrawString("FIGURE 4.9: SYSTEM CLASS DIAGRAM", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1200, 30), $sfCenter)

function Draw-UMLClass {
    param($g, [int]$x, [int]$y, [int]$w, [string]$name, [string[]]$fields, [string[]]$methods, $fill, $pen, $fontH, $fontF, $brush)
    $h = 30 + ($fields.Length * 16) + 6 + ($methods.Length * 16)
    Draw-RoundedBox $g $x $y $w $h 6 $fill $pen
    $g.DrawLine($pen, $x, $y + 26, $x + $w, $y + 26)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($name, $fontH, $brush, (New-Object System.Drawing.RectangleF $x, ($y + 5), $w, 20), $sf)
    $curY = $y + 30
    foreach ($f in $fields) {
        $g.DrawString($f, $fontF, $brush, ($x + 8), $curY)
        $curY += 16
    }
    $g.DrawLine($pen, $x, $curY + 2, $x + $w, $curY + 2)
    $curY += 6
    foreach ($m in $methods) {
        $g.DrawString($m, $fontF, $brush, ($x + 8), $curY)
        $curY += 16
    }
}

Draw-UMLClass $g 50 80 230 "User" @("- id: int", "- name: string", "- email: string", "- role: string", "- points: int") @("+ register()", "+ login()", "+ updateProfile()", "+ logout()") $fillBlueLight $penDark $fontHead $fontCode $brushText

Draw-UMLClass $g 340 80 230 "Customer" @("- address: string", "- city: string", "- pincode: string") @("+ bookAppointment()", "+ requestCustomQuote()", "+ buildGlamPackage()", "+ purchaseAccessories()") $fillBlueLight $penDark $fontHead $fontCode $brushText

Draw-UMLClass $g 630 80 230 "ServiceProvider" @("- specialty: string", "- experienceYears: int", "- rating: float", "- available: bool") @("+ setSchedule()", "+ submitQuote()", "+ acceptBooking()", "+ completeService()") $fillGreenLight $penDark $fontHead $fontCode $brushText

Draw-UMLClass $g 920 80 230 "Administrator" @("- adminPermissions: list") @("+ approveProvider()", "+ manageInventory()", "+ setServicePricing()", "+ generateReport()") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-UMLClass $g 50 420 230 "BeautyService" @("- id: int", "- name: string", "- category: string", "- price: int", "- description: string") @("+ getDetails()", "+ filterCategory()", "+ checkAvailability()") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-UMLClass $g 340 420 230 "Booking" @("- code: string", "- service: string", "- professional: string", "- date: string", "- time: string", "- status: string") @("+ createBooking()", "+ updateStatus()", "+ cancelBooking()", "+ getReceipt()") $fillPinkLight $penPrimary $fontHead $fontCode $brushText

Draw-UMLClass $g 630 420 230 "Order" @("- code: string", "- items: list", "- total: int", "- status: string", "- paymentMethod: string") @("+ checkout()", "+ verifyStock()", "+ trackOrder()", "+ calculateSplit()") $fillAmberLight $penDark $fontHead $fontCode $brushText

Draw-UMLClass $g 920 420 230 "AccessoryItem" @("- id: int", "- name: string", "- price: int", "- stock: int") @("+ updateStock()", "+ addToCart()", "+ deductInventory()") $fillAmberLight $penDark $fontHead $fontCode $brushText

# Inheritance / Association lines
$penAssoc = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(71, 85, 105), 1.5)
$g.DrawLine($penAssoc, 280, 150, 340, 150)
$g.DrawLine($penAssoc, 570, 150, 630, 150)
$g.DrawLine($penAssoc, 860, 150, 920, 150)
$g.DrawLine($penAssoc, 160, 270, 160, 420)
$g.DrawLine($penAssoc, 450, 260, 450, 420)
$g.DrawLine($penAssoc, 740, 280, 740, 420)
$g.DrawLine($penAssoc, 860, 490, 920, 490)

$c.Bitmap.Save("$destDir/figure_4_9_class.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_9_class.png"

# ==========================================
# 9. Figure 4.10: UML Sequence Diagram (Booking)
# ==========================================
$c = New-Canvas 1200 700
$g = $c.Graphics
$g.DrawString("FIGURE 4.10: SEQUENCE DIAGRAM - SERVICE APPOINTMENT BOOKING", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

$actors = @(
    @{ Name="Customer"; X=100 },
    @{ Name="Web UI (api.js)"; X=350 },
    @{ Name="Backend Router"; X=600 },
    @{ Name="Database (SQLite)"; X=850 },
    @{ Name="Provider"; X=1050 }
)
$penLife = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(148, 163, 184), 1.5)
$penLife.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash

foreach ($a in $actors) {
    Draw-RoundedBox $g ($a.X - 60) 70 120 40 6 $fillBlueLight $penDark
    $g.DrawString($a.Name, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF ($a.X - 60), 70, 120, 40), $sfCenter)
    $g.DrawLine($penLife, $a.X, 110, $a.X, 650)
}

function Draw-SeqMsg {
    param($g, [int]$x1, [int]$x2, [int]$y, [string]$text, [bool]$dash = $false)
    $p = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(30, 58, 138), 1.5)
    $p.EndCap = [System.Drawing.Drawing2D.LineCap]::ArrowAnchor
    if ($dash) { $p.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash }
    $g.DrawLine($p, $x1, $y, $x2, $y)
    $p.Dispose()
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $midX = ($x1 + $x2) / 2
    $g.DrawString($text, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF ($midX - 120), ($y - 18), 240, 18), $sf)
}

Draw-SeqMsg $g 100 350 150 "1: selectService(id, date, slot)"
Draw-SeqMsg $g 350 600 190 "2: POST /api/bookings"
Draw-SeqMsg $g 600 850 230 "3: validatePincode & checkConflict"
Draw-SeqMsg $g 850 600 270 "4: return slotAvailable: true" $true
Draw-SeqMsg $g 600 850 310 "5: INSERT INTO bookings (code, status='Pending')"
Draw-SeqMsg $g 850 600 350 "6: booking record saved" $true
Draw-SeqMsg $g 600 1050 390 "7: notifyProviderNewBooking(code)"
Draw-SeqMsg $g 600 350 430 "8: return booking confirmation JSON" $true
Draw-SeqMsg $g 350 100 470 "9: render booking-confirmation.html" $true
Draw-SeqMsg $g 1050 600 520 "10: PATCH /api/provider/bookings/:id (Accept)"
Draw-SeqMsg $g 600 850 560 "11: UPDATE bookings SET status='Accepted'"
Draw-SeqMsg $g 600 350 600 "12: push status update to customer" $true

$c.Bitmap.Save("$destDir/figure_4_10_seq_booking.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_10_seq_booking.png"

# ==========================================
# 10. Figure 4.11: UML Sequence Diagram (Quote)
# ==========================================
$c = New-Canvas 1200 650
$g = $c.Graphics
$g.DrawString("FIGURE 4.11: SEQUENCE DIAGRAM - CUSTOM DESIGN & QUOTATION", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

foreach ($a in $actors) {
    Draw-RoundedBox $g ($a.X - 60) 70 120 40 6 $fillPinkLight $penPrimary
    $g.DrawString($a.Name, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF ($a.X - 60), 70, 120, 40), $sfCenter)
    $g.DrawLine($penLife, $a.X, 110, $a.X, 600)
}

Draw-SeqMsg $g 100 350 150 "1: uploadDesign(image, notes, budget)"
Draw-SeqMsg $g 350 600 190 "2: POST /api/quotes"
Draw-SeqMsg $g 600 850 230 "3: INSERT INTO quotes (status='Sent')"
Draw-SeqMsg $g 850 600 270 "4: quote record created" $true
Draw-SeqMsg $g 600 1050 310 "5: notifyProviderCustomQuote(quoteId)"
Draw-SeqMsg $g 1050 600 360 "6: PATCH /api/quotes/:id (provider_quote=750)"
Draw-SeqMsg $g 600 850 400 "7: UPDATE quotes SET status='Quoted'"
Draw-SeqMsg $g 600 350 440 "8: notify customer of quotation" $true
Draw-SeqMsg $g 350 100 480 "9: display quote on custom-quote.html" $true
Draw-SeqMsg $g 100 350 530 "10: acceptQuote() -> proceed to booking"
Draw-SeqMsg $g 350 600 570 "11: convertQuoteToBooking(quoteId)"

$c.Bitmap.Save("$destDir/figure_4_11_seq_quote.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_11_seq_quote.png"

# ==========================================
# 11. Figure 4.12: UML Sequence Diagram (Order)
# ==========================================
$c = New-Canvas 1200 650
$g = $c.Graphics
$g.DrawString("FIGURE 4.12: SEQUENCE DIAGRAM - ACCESSORIES CART & CHECKOUT", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

$actorsOrder = @(
    @{ Name="Customer"; X=100 },
    @{ Name="Cart UI"; X=350 },
    @{ Name="Checkout API"; X=600 },
    @{ Name="SQLite DB"; X=850 },
    @{ Name="Inventory Engine"; X=1050 }
)
foreach ($a in $actorsOrder) {
    Draw-RoundedBox $g ($a.X - 60) 70 120 40 6 $fillAmberLight $penDark
    $g.DrawString($a.Name, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF ($a.X - 60), 70, 120, 40), $sfCenter)
    $g.DrawLine($penLife, $a.X, 110, $a.X, 600)
}

Draw-SeqMsg $g 100 350 150 "1: addToCart(accessoryId, qty)"
Draw-SeqMsg $g 350 600 190 "2: POST /api/cart"
Draw-SeqMsg $g 600 850 230 "3: INSERT/UPDATE cart_items"
Draw-SeqMsg $g 100 350 280 "4: click Proceed to Checkout"
Draw-SeqMsg $g 350 600 320 "5: POST /api/orders (address, payment)"
Draw-SeqMsg $g 600 1050 360 "6: verifyStockAvailability(items)"
Draw-SeqMsg $g 1050 600 400 "7: stock confirmed" $true
Draw-SeqMsg $g 600 850 440 "8: INSERT INTO orders & order_items"
Draw-SeqMsg $g 600 1050 480 "9: UPDATE accessories SET stock = stock - qty"
Draw-SeqMsg $g 600 850 520 "10: DELETE FROM cart_items WHERE user_id"
Draw-SeqMsg $g 600 350 560 "11: return order confirmation (code)" $true
Draw-SeqMsg $g 350 100 600 "12: render beauty-receipt.html" $true

$c.Bitmap.Save("$destDir/figure_4_12_seq_order.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_12_seq_order.png"

# ==========================================
# 12. Figure 4.13: UML Activity Diagram (Booking)
# ==========================================
$c = New-Canvas 1100 800
$g = $c.Graphics
$g.DrawString("FIGURE 4.13: ACTIVITY DIAGRAM - APPOINTMENT BOOKING PROCESS", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1000, 30), $sfCenter)

# Start node
$g.FillEllipse($brushText, 535, 70, 30, 30)
Draw-ArrowLine $g 550 100 550 140 $arrowColor

$acts = @(
    @{ T="Browse Services & Design Gallery"; Y=140 },
    @{ T="Select Nail Art / Mehendi Design & Professional"; Y=220 },
    @{ T="Choose Preferred Appointment Date & Time Slot"; Y=300 },
    @{ T="Validate Service Area Pincode"; Y=380 }
)
foreach ($a in $acts) {
    Draw-RoundedBox $g 400 $a.Y 300 45 6 $fillPinkLight $penPrimary
    $g.DrawString($a.T, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, $a.Y, 300, 45), $sfCenter)
}

Draw-ArrowLine $g 550 185 550 220 $arrowColor
Draw-ArrowLine $g 550 265 550 300 $arrowColor
Draw-ArrowLine $g 550 345 550 380 $arrowColor
Draw-ArrowLine $g 550 425 550 460 $arrowColor

# Decision Diamond
$pathDec = New-Object System.Drawing.Drawing2D.GraphicsPath
$pathDec.AddPolygon(@(
    (New-Object System.Drawing.Point 550, 460),
    (New-Object System.Drawing.Point 610, 495),
    (New-Object System.Drawing.Point 550, 530),
    (New-Object System.Drawing.Point 490, 495)
))
$g.FillPath($fillAmberLight, $pathDec)
$g.DrawPath($penDark, $pathDec)
$g.DrawString("Pincode`nCovered?", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 500, 480, 100, 30), $sfCenter)

# Branch No
Draw-ArrowLine $g 490 495 250 495 $arrowColor
Draw-RoundedBox $g 120 475 130 40 6 $fillPurpleLight $penDark
$g.DrawString("Show Service Area`nUnavailable Notice", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 120, 475, 130, 40), $sfCenter)
$g.DrawString("[No]", $fontSmall, $brushText, 380, 475)

# Branch Yes
Draw-ArrowLine $g 550 530 550 570 $arrowColor
$g.DrawString("[Yes]", $fontSmall, $brushText, 560, 540)

Draw-RoundedBox $g 400 570 300 45 6 $fillPinkLight $penPrimary
$g.DrawString("Enter Address & Choose Payment Mode", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, 570, 300, 45), $sfCenter)
Draw-ArrowLine $g 550 615 550 650 $arrowColor

Draw-RoundedBox $g 400 650 300 45 6 $fillGreenLight $penDark
$g.DrawString("Confirm Booking & Issue Reference Code (BNxxxx)", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, 650, 300, 45), $sfCenter)
Draw-ArrowLine $g 550 695 550 735 $arrowColor

# End Node
$g.DrawEllipse($penDark, 535, 735, 30, 30)
$g.FillEllipse($brushText, 540, 740, 20, 20)

$c.Bitmap.Save("$destDir/figure_4_13_activity_booking.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_13_activity_booking.png"

# ==========================================
# 13. Figure 4.14: UML Activity Diagram (Order)
# ==========================================
$c = New-Canvas 1100 800
$g = $c.Graphics
$g.DrawString("FIGURE 4.14: ACTIVITY DIAGRAM - ACCESSORIES PURCHASE & CHECKOUT", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1000, 30), $sfCenter)

$g.FillEllipse($brushText, 535, 70, 30, 30)
Draw-ArrowLine $g 550 100 550 140 $arrowColor

$actsO = @(
    @{ T="Browse Accessories Catalog (Earrings, Bangles, Hair)"; Y=140 },
    @{ T="Add Product to Cart or Wishlist"; Y=220 },
    @{ T="View Cart, Adjust Quantities & Apply GlamPass Discount"; Y=300 },
    @{ T="Check Inventory Stock Availability"; Y=380 }
)
foreach ($a in $actsO) {
    Draw-RoundedBox $g 400 $a.Y 300 45 6 $fillAmberLight $penDark
    $g.DrawString($a.T, $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, $a.Y, 300, 45), $sfCenter)
}

Draw-ArrowLine $g 550 185 550 220 $arrowColor
Draw-ArrowLine $g 550 265 550 300 $arrowColor
Draw-ArrowLine $g 550 345 550 380 $arrowColor
Draw-ArrowLine $g 550 425 550 460 $arrowColor

# Decision Diamond
$pathDec2 = New-Object System.Drawing.Drawing2D.GraphicsPath
$pathDec2.AddPolygon(@(
    (New-Object System.Drawing.Point 550, 460),
    (New-Object System.Drawing.Point 610, 495),
    (New-Object System.Drawing.Point 550, 530),
    (New-Object System.Drawing.Point 490, 495)
))
$g.FillPath($fillAmberLight, $pathDec2)
$g.DrawPath($penDark, $pathDec2)
$g.DrawString("Stock`nSufficient?", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 500, 480, 100, 30), $sfCenter)

Draw-ArrowLine $g 490 495 250 495 $arrowColor
Draw-RoundedBox $g 120 475 130 40 6 $fillPinkLight $penPrimary
$g.DrawString("Display Out of Stock`nWarning to User", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 120, 475, 130, 40), $sfCenter)
$g.DrawString("[No]", $fontSmall, $brushText, 380, 475)

Draw-ArrowLine $g 550 530 550 570 $arrowColor
$g.DrawString("[Yes]", $fontSmall, $brushText, 560, 540)

Draw-RoundedBox $g 400 570 300 45 6 $fillAmberLight $penDark
$g.DrawString("Enter Shipping Address & Select Payment", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, 570, 300, 45), $sfCenter)
Draw-ArrowLine $g 550 615 550 650 $arrowColor

Draw-RoundedBox $g 400 650 300 45 6 $fillGreenLight $penDark
$g.DrawString("Deduct Stock, Create Order & Issue Digital Receipt", $fontSmall, $brushText, (New-Object System.Drawing.RectangleF 400, 650, 300, 45), $sfCenter)
Draw-ArrowLine $g 550 695 550 735 $arrowColor

$g.DrawEllipse($penDark, 535, 735, 30, 30)
$g.FillEllipse($brushText, 540, 740, 20, 20)

$c.Bitmap.Save("$destDir/figure_4_14_activity_order.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_14_activity_order.png"

# ==========================================
# 14. Figure 4.15: State Machine Diagram (Booking Lifecycle)
# ==========================================
$c = New-Canvas 1200 550
$g = $c.Graphics
$g.DrawString("FIGURE 4.15: STATE MACHINE DIAGRAM - APPOINTMENT BOOKING LIFECYCLE", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

# Start
$g.FillEllipse($brushText, 60, 250, 26, 26)
Draw-ArrowLine $g 86 263 150 263 $arrowColor
$g.DrawString("submitBooking()", $fontSmall, $brushText, 80, 240)

# State: Pending
Draw-RoundedBox $g 150 235 150 56 12 $fillAmberLight $penDark
$g.DrawString("PENDING", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 150, 250, 150, 25), $sfCenter)

# State: Accepted
Draw-RoundedBox $g 430 235 150 56 12 $fillGreenLight $penDark
$g.DrawString("ACCEPTED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 430, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 300 263 430 263 $arrowColor
$g.DrawString("providerAccepts()", $fontSmall, $brushText, 310, 240)

# State: In Progress
Draw-RoundedBox $g 710 235 150 56 12 $fillBlueLight $penDark
$g.DrawString("IN PROGRESS", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 710, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 580 263 710 263 $arrowColor
$g.DrawString("appointmentCommences()", $fontSmall, $brushText, 585, 240)

# State: Completed
Draw-RoundedBox $g 980 235 150 56 12 $fillGreenLight $penDark
$g.DrawString("COMPLETED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 980, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 860 263 980 263 $arrowColor
$g.DrawString("serviceDelivered()", $fontSmall, $brushText, 870, 240)

# Final Node for Completed
Draw-ArrowLine $g 1055 291 1055 350 $arrowColor
$g.DrawEllipse($penDark, 1042, 350, 26, 26)
$g.FillEllipse($brushText, 1046, 354, 18, 18)

# State: Rejected (Below Pending)
Draw-RoundedBox $g 290 390 140 50 12 $fillPinkLight $penPrimary
$g.DrawString("REJECTED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 290, 400, 140, 25), $sfCenter)
Draw-ArrowLine $g 225 291 290 395 $arrowColor
$g.DrawString("providerRejects()", $fontSmall, $brushText, 180, 340)

# State: Cancelled (Above Pending/Accepted)
Draw-RoundedBox $g 360 80 140 50 12 $fillPurpleLight $penDark
$g.DrawString("CANCELLED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 360, 90, 140, 25), $sfCenter)
Draw-ArrowLine $g 225 235 360 120 $arrowColor
$g.DrawString("customerCancels()", $fontSmall, $brushText, 210, 150)
Draw-ArrowLine $g 505 235 440 130 $arrowColor
$g.DrawString("cancelBeforeStart()", $fontSmall, $brushText, 470, 170)

# Final Node for Rejected / Cancelled
$g.DrawEllipse($penDark, 480, 400, 26, 26)
$g.FillEllipse($brushText, 484, 404, 18, 18)
Draw-ArrowLine $g 430 415 480 415 $arrowColor

$g.DrawEllipse($penDark, 550, 92, 26, 26)
$g.FillEllipse($brushText, 554, 96, 18, 18)
Draw-ArrowLine $g 500 105 550 105 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_15_state_booking.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_15_state_booking.png"

# ==========================================
# 15. Figure 4.16: State Machine Diagram (Order Lifecycle)
# ==========================================
$c = New-Canvas 1200 550
$g = $c.Graphics
$g.DrawString("FIGURE 4.16: STATE MACHINE DIAGRAM - ACCESSORIES ORDER LIFECYCLE", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1100, 30), $sfCenter)

$g.FillEllipse($brushText, 60, 250, 26, 26)
Draw-ArrowLine $g 86 263 150 263 $arrowColor
$g.DrawString("checkout()", $fontSmall, $brushText, 90, 240)

# State: Placed
Draw-RoundedBox $g 150 235 150 56 12 $fillAmberLight $penDark
$g.DrawString("PLACED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 150, 250, 150, 25), $sfCenter)

# State: Processing
Draw-RoundedBox $g 430 235 150 56 12 $fillBlueLight $penDark
$g.DrawString("PROCESSING", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 430, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 300 263 430 263 $arrowColor
$g.DrawString("adminVerifies()", $fontSmall, $brushText, 320, 240)

# State: Shipped
Draw-RoundedBox $g 710 235 150 56 12 $fillPurpleLight $penDark
$g.DrawString("SHIPPED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 710, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 580 263 710 263 $arrowColor
$g.DrawString("dispatchOrder()", $fontSmall, $brushText, 600, 240)

# State: Delivered
Draw-RoundedBox $g 980 235 150 56 12 $fillGreenLight $penDark
$g.DrawString("DELIVERED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 980, 250, 150, 25), $sfCenter)
Draw-ArrowLine $g 860 263 980 263 $arrowColor
$g.DrawString("handedToCustomer()", $fontSmall, $brushText, 865, 240)

Draw-ArrowLine $g 1055 291 1055 350 $arrowColor
$g.DrawEllipse($penDark, 1042, 350, 26, 26)
$g.FillEllipse($brushText, 1046, 354, 18, 18)

# State: Cancelled
Draw-RoundedBox $g 290 390 140 50 12 $fillPinkLight $penPrimary
$g.DrawString("CANCELLED", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 290, 400, 140, 25), $sfCenter)
Draw-ArrowLine $g 225 291 290 395 $arrowColor
$g.DrawString("cancelBeforeShip()", $fontSmall, $brushText, 180, 340)

$g.DrawEllipse($penDark, 480, 400, 26, 26)
$g.FillEllipse($brushText, 484, 404, 18, 18)
Draw-ArrowLine $g 430 415 480 415 $arrowColor

$c.Bitmap.Save("$destDir/figure_4_16_state_order.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_4_16_state_order.png"

# ==========================================
# 16. Figure 7.1: UI Navigation Flow Map
# ==========================================
$c = New-Canvas 1300 800
$g = $c.Graphics
$g.DrawString("FIGURE 7.0: SYSTEM USER INTERFACE NAVIGATION AND SCREEN HIERARCHY", $fontTitle, $brushText, (New-Object System.Drawing.RectangleF 50, 20, 1200, 30), $sfCenter)

# Root: index.html / home.html
Draw-RoundedBox $g 520 80 260 55 8 $fillPinkLight $penPrimary
$g.DrawString("HOME / LANDING PAGE`n(home.html / index.html)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 520, 85, 260, 45), $sfCenter)

# Auth Group
Draw-RoundedBox $g 50 200 220 50 8 $fillBlueLight $penDark
$g.DrawString("AUTHENTICATION`n(login.html / register.html)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 50, 205, 220, 40), $sfCenter)

# Services Group
Draw-RoundedBox $g 300 200 220 50 8 $fillPinkLight $penPrimary
$g.DrawString("SERVICES & GALLERY`n(services.html / custom-design.html)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 300, 205, 220, 40), $sfCenter)

# Booking Group
Draw-RoundedBox $g 550 200 220 50 8 $fillGreenLight $penDark
$g.DrawString("APPOINTMENT BOOKING`n(booking.html / confirmation)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 550, 205, 220, 40), $sfCenter)

# Marketplace Group
Draw-RoundedBox $g 800 200 220 50 8 $fillAmberLight $penDark
$g.DrawString("ACCESSORIES SHOP`n(accessories.html / cart / checkout)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 800, 205, 220, 40), $sfCenter)

# Special Group
Draw-RoundedBox $g 1050 200 200 50 8 $fillPurpleLight $penDark
$g.DrawString("GLAMPASS & PACKAGES`n(pass / package / split-payment)", $fontHead, $brushText, (New-Object System.Drawing.RectangleF 1050, 205, 200, 40), $sfCenter)

# Dashboards Row
Draw-RoundedBox $g 100 400 300 120 8 $fillBlueLight $penDark
$g.DrawString("CUSTOMER PORTAL`n• customer-dashboard.html`n• profile.html`n• order-tracking.html`n• previous-look.html`n• beauty-receipt.html", $fontSmall, $brushText, 120, 410)

Draw-RoundedBox $g 500 400 300 120 8 $fillGreenLight $penDark
$g.DrawString("PROVIDER PORTAL`n• provider-dashboard.html`n• provider-calendar.html`n• provider-bookings.html`n• custom-quote.html`n• swap.html", $fontSmall, $brushText, 520, 410)

Draw-RoundedBox $g 900 400 300 120 8 $fillAmberLight $penDark
$g.DrawString("ADMINISTRATOR CENTER`n• admin-dashboard.html`n• User Verification & Approvals`n• Booking & Order Management`n• Service & Stock Inventory`n• Revenue & Activity Metrics", $fontSmall, $brushText, 920, 410)

# Connectors
Draw-ArrowLine $g 650 135 160 200 $arrowColor
Draw-ArrowLine $g 650 135 410 200 $arrowColor
Draw-ArrowLine $g 650 135 660 200 $arrowColor
Draw-ArrowLine $g 650 135 910 200 $arrowColor
Draw-ArrowLine $g 650 135 1150 200 $arrowColor

Draw-ArrowLine $g 160 250 250 400 $arrowColor
Draw-ArrowLine $g 660 250 650 400 $arrowColor
Draw-ArrowLine $g 910 250 1050 400 $arrowColor

$c.Bitmap.Save("$destDir/figure_7_ui_flow.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bitmap.Dispose()
Write-Output "Generated figure_7_ui_flow.png"

Write-Output "ALL 15 DIAGRAMS GENERATED SUCCESSFULLY!"

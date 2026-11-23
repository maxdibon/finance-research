# deck.ps1 - the design system's slide-deck library: Dibon's house look in PowerPoint, built with
# PowerPoint's own COM object. Dot-source it from a deck script; deck-template.ps1 beside it is the
# example to copy. Needs Microsoft PowerPoint on the machine (Windows) and Node for the icons.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File design/system/deck-template.ps1 -Out build/deck/template.pptx -Render build/deck/png
#
# A deck script sets $Deck before dot-sourcing this file (anything left out takes the default below):
#
#   $Deck = @{
#     Number = 'DC-FS-DK-MTG-000'   # the document number (design system section 7): DC-FS, kind DK, a type, a serial
#     Version = '1.0'               # the version it will be issued as; a draft carries it too
#     Status = 'draft'              # draft, internal or shared print the word in the footer; issued prints none
#     For = '<Organisation>'        # "Prepared for <Organisation>" in the footer; '' leaves it out
#     Date = '2026-11-19'           # year first; shown as 19 November 2026
#     Classification = 'Confidential'
#     Title = 'Meeting'             # the title in the file's name: Dibon-<title>-v<version>[-draft]-<date>[-for-<recipient>]
#   }
#   . <repository>/design/system/deck.ps1
#   Start-Deck
#   try { ...New-Slide, Add-Card and the rest...; Save-Deck $Out $Render } finally { Close-Deck }
#
# The slide is 960 x 540 points. Keep 48 points at each side (content from x 48 to 912), the title
# at y 52, content from about y 108, and everything above the footer band, which starts at y 500.
# Sizes and positions are cast to [single] before they reach COM. Never name a parameter or variable
# after a colour below: PowerShell is case-insensitive, so $line would hide $LINE. ASCII only in this
# file and in a deck script; [char]0x00B7 is the middle dot ($dot here).
#
# Icons are Dibon's line icons, from the one library design/system/icons.js, written
# as SVG by deck-icons.js to build/deck/icons (git-ignored); Start-Deck writes them if they are
# missing. Keys include collect gateway escrow mfi sacco recon sme omni suite approvals messaging
# identity route server compass evidence chat layers bureau rails insights bank shield pin cube key
# log pulse people store phone plug; colours plum, amber, aub, cream.
#
# A blank for our own team is Add-Blank (amber, dashed, "[ fill in ]", named FILL - <what> in the
# Selection Pane); Add-BlanksSlide, called last, lists every blank on a hidden slide. The editable
# file stays with us; what leaves is a PDF under the same name (design system section 7).

$ErrorActionPreference = 'Stop'
$dot = [string][char]0x00B7
$cr = [string][char]13
$DeckRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$DeckInvariant = [Globalization.CultureInfo]::InvariantCulture

# Colours: the design system's tokens (section 2), as PowerPoint's BGR integers.
function Rgb([string]$h) { [Convert]::ToInt32($h.Substring(4,2) + $h.Substring(2,2) + $h.Substring(0,2), 16) }
$AUB = Rgb '280430'; $PLUM = Rgb '460d4d'; $AMBER = Rgb 'fbb236'; $AMBTXT = Rgb '8a5a00'
$CREAM = Rgb 'fff2eb'; $PAPER = Rgb 'fffaf6'; $INK = Rgb '23122a'; $MUTED = Rgb '5e4c66'
$LINE = Rgb 'ead9dc'; $WHITE = Rgb 'ffffff'; $BLANK = Rgb 'ffe7b8'; $SOFT = Rgb 'cbb8d0'
$FONT = 'Calibri'

# The deck's words (design system section 7, "What leaves Dibon"): a deck script sets $DeckCopy to
# its Markdown copy before dot-sourcing this file, and holds only the layout. The copy's "## Deck"
# section becomes $Deck; Get-CopyText, Get-CopyList, Get-CopyPair and Get-CopyItems read the rest,
# and stop the build when the copy lacks what the layout asks for.
if (-not ($Deck -is [hashtable])) { $Deck = @{} }
$DeckWords = $null
if ($DeckCopy) {
  $was = [Console]::OutputEncoding; [Console]::OutputEncoding = [Text.Encoding]::UTF8
  try { $json = & node (Join-Path $PSScriptRoot 'deck-copy.js') $DeckCopy } finally { [Console]::OutputEncoding = $was }
  if ($LASTEXITCODE -ne 0) { throw "could not read the deck's copy, $DeckCopy" }
  $DeckWords = ($json -join "`n") | ConvertFrom-Json
  foreach ($k in @('Number', 'Version', 'Status', 'For', 'Date', 'Classification', 'Title')) { $Deck[$k] = [string]$DeckWords.deck.$k }
}
function Get-CopySlide([string]$slide) {
  if (-not $DeckWords) { throw 'no copy: set $DeckCopy to the deck''s Markdown copy before dot-sourcing deck.ps1' }
  $s = $DeckWords.slides.$slide
  if (-not $s) { throw "the copy $DeckCopy has no '## $slide'" }
  return $s
}
function Get-ItemText($item, [string]$field) {
  $v = $item.fields.$field
  if ($null -eq $v -or $v -is [array]) { throw "'$($item.title)' in $DeckCopy has no **${field}:** line of text" }
  return [string]$v
}
function Get-ItemList($item, [string]$field, [int]$count = -1) {
  $v = $item.fields.$field
  if ($null -eq $v) { throw "'$($item.title)' in $DeckCopy has no **${field}:** list" }
  $v = [string[]]@($v)
  if ($count -ge 0 -and $v.Count -ne $count) { throw "'$($item.title)' **${field}:** in $DeckCopy has $($v.Count) items; the layout has room for $count" }
  return ,$v
}
function Get-CopyText([string]$slide, [string]$field) { $s = Get-CopySlide $slide; return (Get-ItemText ([pscustomobject]@{ title = "## $slide"; fields = $s.fields }) $field) }
function Get-CopyList([string]$slide, [string]$field, [int]$count = -1) { $s = Get-CopySlide $slide; return (Get-ItemList ([pscustomobject]@{ title = "## $slide"; fields = $s.fields }) $field $count) }
# A line in two halves, "the first | the second", for a band's plum and amber parts or a blank's caption and name.
function Split-CopyPair([string]$text, [string]$sep = ' | ') {
  $i = $text.IndexOf($sep)
  if ($i -lt 0) { throw "'$text' in $DeckCopy needs two parts, split by '$sep'" }
  return ,@($text.Substring(0, $i), $text.Substring($i + $sep.Length))
}
function Get-CopyPair([string]$slide, [string]$field) { return (Split-CopyPair (Get-CopyText $slide $field)) }
function Get-CopyItems([string]$slide, [int]$count = -1) {
  $items = @((Get-CopySlide $slide).items)
  if ($count -ge 0 -and $items.Count -ne $count) { throw "'## $slide' in $DeckCopy has $($items.Count) cards; the layout has room for $count. Change the layout first, then the copy" }
  return ,$items
}

# The deck's settings: $Deck, from the copy or the caller, with defaults for anything left out.
$DeckDefaults = @{
  Number = 'DC-FS-DK-MTG-000'; Version = '1.0'; Status = 'draft'; For = ''
  Date = (Get-Date).ToString('yyyy-MM-dd'); Classification = 'Confidential'; Title = 'Deck'
  Logo = (Join-Path $DeckRoot 'design\brand\dibon_logo_white.png')
  Icons = (Join-Path $DeckRoot 'build\deck\icons')
}
foreach ($k in $DeckDefaults.Keys) { if (-not $Deck.ContainsKey($k) -or $null -eq $Deck[$k]) { $Deck[$k] = $DeckDefaults[$k] } }
if ($Deck.Status -notin @('draft', 'internal', 'shared', 'issued')) { throw "Deck status '$($Deck.Status)' is not draft, internal, shared or issued (design system section 7)" }
if ($Deck.Number -notmatch '^DC-FS-[A-Z]{2}-[A-Z]{3}-\d{3}$') { Write-Warning "Deck number '$($Deck.Number)' is not in the form DC-FS-DK-MTG-001 (design system section 7)" }
$DeckDay = [datetime]::ParseExact($Deck.Date, 'yyyy-MM-dd', $DeckInvariant)

# The number, the version and, until it is issued, the status word: "DC-FS-DK-MTG-000  .  v1.0 draft".
function Get-DeckMark {
  $v = "v$($Deck.Version)"; if ($Deck.Status -ne 'issued') { $v += " $($Deck.Status)" }
  return "$($Deck.Number)  $dot  $v"
}
# The footer's line: number, version, status, who it is for, the date, the classification.
function Get-DeckFooter {
  $parts = @(Get-DeckMark)
  if ($Deck.For) { $parts += "Prepared for $($Deck.For)" }
  $parts += $DeckDay.ToString('d MMMM yyyy', $DeckInvariant)
  if ($Deck.Classification) { $parts += $Deck.Classification }
  return ($parts -join "  $dot  ")
}
# The file name design system section 7 gives the deck, without its extension.
function Get-DeckFileName {
  $clean = { param($t) (($t -replace '[^A-Za-z0-9 -]', '').Trim() -replace '\s+', '-') }
  $n = "Dibon-$(& $clean $Deck.Title)-v$($Deck.Version)"
  if ($Deck.Status -ne 'issued') { $n += "-$($Deck.Status)" }
  $n += "-$($Deck.Date)"
  if ($Deck.For) { $n += "-for-$(& $clean $Deck.For)" }
  return $n
}
# Colours the status word in a line written by Get-DeckMark, so a draft cannot pass for the issued deck.
function Set-StatusColour($box, $colour) {
  if ($Deck.Status -eq 'issued') { return }
  $text = $box.TextFrame.TextRange.Text
  $i = $text.IndexOf("v$($Deck.Version) $($Deck.Status)")
  if ($i -lt 0) { return }
  $w = $box.TextFrame.TextRange.Characters($i + $Deck.Version.Length + 3, $Deck.Status.Length)
  $w.Font.Color.RGB = $colour; $w.Font.Bold = -1
}
function Resolve-DeckPath([string]$p) {
  return [IO.Path]::GetFullPath([IO.Path]::Combine((Get-Location).ProviderPath, $p))
}

# Opens PowerPoint, hidden, with an empty 960 x 540 deck; writes the icons first if they are missing.
function Start-Deck {
  if (-not (Test-Path (Join-Path $Deck.Icons 'route-plum.svg'))) {
    & node (Join-Path $PSScriptRoot 'deck-icons.js') $Deck.Icons | Write-Host
    if ($LASTEXITCODE -ne 0) { throw "could not write the icons: run node design/system/deck-icons.js" }
  }
  if (-not (Test-Path $Deck.Logo)) { throw "no logo at $($Deck.Logo)" }
  $script:DeckApp = New-Object -ComObject PowerPoint.Application
  $script:DeckPres = $script:DeckApp.Presentations.Add(0)
  $script:DeckPres.PageSetup.SlideWidth = 960; $script:DeckPres.PageSetup.SlideHeight = 540
  return $script:DeckPres
}
# Saves the deck, with the commit it was built from in its Keywords (design system section 7); with
# -Pdf, also the PDF beside it, the copy that leaves; with a folder, each slide as PNG (s01.png ...)
# to look at. To send the PDF: node tools/issue.js keep <the PDF> --client <folder> and the rest.
function Save-Deck([string]$Out, [string]$Render, [switch]$Pdf) {
  if (-not $Out) { $Out = Join-Path $DeckRoot ('build\deck\' + (Get-DeckFileName) + '.pptx') }
  $path = Resolve-DeckPath $Out
  $dir = Split-Path $path -Parent
  if (-not (Test-Path $dir)) { [void](New-Item -ItemType Directory -Force $dir) }
  $stamp = & node (Join-Path $DeckRoot 'tools\issue.js') stamp
  if ($LASTEXITCODE -ne 0 -or -not $stamp) { throw 'could not read the commit to stamp: node tools/issue.js stamp' }
  # Office's document properties answer only late-bound calls from PowerShell.
  $props = $script:DeckPres.BuiltInDocumentProperties
  $kw = [System.__ComObject].InvokeMember('Item', [Reflection.BindingFlags]::GetProperty, $null, $props, @('Keywords'))
  [void][System.__ComObject].InvokeMember('Value', [Reflection.BindingFlags]::SetProperty, $null, $kw, @([string]$stamp))
  $script:DeckPres.SaveAs($path)
  if ($Pdf) {
    $pdfPath = [IO.Path]::ChangeExtension($path, '.pdf')
    $script:DeckPres.SaveAs($pdfPath, 32)
    "pdf: $pdfPath  ($stamp)"
  }
  if ($Render) {
    $png = Resolve-DeckPath $Render
    if (-not (Test-Path $png)) { [void](New-Item -ItemType Directory -Force $png) }
    for ($i = 1; $i -le $script:DeckPres.Slides.Count; $i++) {
      $script:DeckPres.Slides.Item($i).Export((Join-Path $png ("s{0:d2}.png" -f $i)), 'PNG', 1280, 720)
    }
  }
  "slides: $($script:DeckPres.Slides.Count)  saved: $path"
}
# Closes the deck and PowerPoint, even after a failed build (call it from finally). PowerPoint is
# left running if someone has other presentations open in it.
function Close-Deck {
  if ($script:DeckPres) { try { $script:DeckPres.Saved = -1; $script:DeckPres.Close() } catch { } }
  if ($script:DeckApp) {
    try { if ($script:DeckApp.Presentations.Count -eq 0) { $script:DeckApp.Quit() } } catch { }
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($script:DeckApp)
  }
  $script:DeckPres = $null; $script:DeckApp = $null
}

# ---- shapes and text --------------------------------------------------------------------------

# A text box with no margins. align: 1 left, 2 centre, 3 right; anchor: 1 top, 3 middle, 4 bottom.
function Add-Text($s, $x, $y, $w, $h, [string]$text, $size = 16, $color = $INK, [switch]$Bold, $align = 1, $anchor = 1, $after = 0, $spacing = 0) {
  $b = $s.Shapes.AddTextbox(1, [single]$x, [single]$y, [single]$w, [single]$h)
  $tf = $b.TextFrame; $tf.WordWrap = -1; $tf.AutoSize = 0
  $tf.MarginLeft = 0; $tf.MarginRight = 0; $tf.MarginTop = 0; $tf.MarginBottom = 0; $tf.VerticalAnchor = $anchor
  $r = $tf.TextRange; $r.Text = $text; $r.Font.Name = $FONT; $r.Font.Size = [single]$size; $r.Font.Color.RGB = $color
  if ($Bold) { $r.Font.Bold = -1 } else { $r.Font.Bold = 0 }
  $r.ParagraphFormat.Alignment = $align; $r.ParagraphFormat.SpaceAfter = [single]$after
  if ($spacing -ne 0) { $b.TextFrame2.TextRange.Font.Spacing = [single]$spacing }
  $b.Height = [single]$h; $b.Width = [single]$w
  return $b
}
# A bulleted list, one item per paragraph, the bullets in amber text (or $bcolor).
function Add-Bullets($s, $x, $y, $w, $h, [string[]]$items, $size = 15, $color = $INK, $bcolor = $AMBTXT) {
  $b = Add-Text $s $x $y $w $h ($items -join $cr) $size $color -after 7
  $pf = $b.TextFrame.TextRange.ParagraphFormat
  $pf.Bullet.Visible = -1; $pf.Bullet.Character = 8226; $pf.Bullet.UseTextColor = 0; $pf.Bullet.Font.Color.RGB = $bcolor
  $b.TextFrame.Ruler.Levels.Item(1).FirstMargin = 0; $b.TextFrame.Ruler.Levels.Item(1).LeftMargin = 16
  return $b
}
# A rounded box: a card's ground. $border $null for none.
function Add-Box($s, $x, $y, $w, $h, $fill, $border = $null, $round = 0.06) {
  $sh = $s.Shapes.AddShape(5, [single]$x, [single]$y, [single]$w, [single]$h)
  $sh.Adjustments.Item(1) = [single]$round
  $sh.Fill.Solid(); $sh.Fill.ForeColor.RGB = $fill; $sh.Shadow.Visible = 0
  if ($null -eq $border) { $sh.Line.Visible = 0 } else { $sh.Line.Visible = -1; $sh.Line.ForeColor.RGB = $border; $sh.Line.Weight = 0.75 }
  return $sh
}
function Add-Rect($s, $x, $y, $w, $h, $fill) {
  $sh = $s.Shapes.AddShape(1, [single]$x, [single]$y, [single]$w, [single]$h)
  $sh.Fill.Solid(); $sh.Fill.ForeColor.RGB = $fill; $sh.Line.Visible = 0; $sh.Shadow.Visible = 0
  return $sh
}
# A freeform through x,y pairs: filled ($fill) or drawn ($stroke, $weight), or both.
function Add-Poly($s, [double[]]$pts, $fill, $stroke = $null, $weight = 0) {
  $fb = $s.Shapes.BuildFreeform(0, [single]$pts[0], [single]$pts[1])
  for ($i = 2; $i -lt $pts.Length; $i += 2) { $fb.AddNodes(0, 0, [single]$pts[$i], [single]$pts[$i + 1]) }
  $sh = $fb.ConvertToShape(); $sh.Shadow.Visible = 0
  if ($null -eq $fill) { $sh.Fill.Visible = 0 } else { $sh.Fill.Solid(); $sh.Fill.ForeColor.RGB = $fill }
  if ($null -eq $stroke) { $sh.Line.Visible = 0 } else { $sh.Line.Visible = -1; $sh.Line.ForeColor.RGB = $stroke; $sh.Line.Weight = [single]$weight }
  return $sh
}
# A filled circle, with an optional bold label centred in it (a step number, a plus sign).
function Add-Dot($s, $x, $y, $d, $fill, [string]$text = '', $fg = $AUB, $size = 16) {
  $sh = $s.Shapes.AddShape(9, [single]$x, [single]$y, [single]$d, [single]$d)
  $sh.Fill.Solid(); $sh.Fill.ForeColor.RGB = $fill; $sh.Line.Visible = 0; $sh.Shadow.Visible = 0
  if ($text -ne '') {
    $tf = $sh.TextFrame; $tf.MarginLeft = 0; $tf.MarginRight = 0; $tf.MarginTop = 0; $tf.MarginBottom = 0
    $r = $tf.TextRange; $r.Text = $text; $r.Font.Name = $FONT; $r.Font.Size = [single]$size; $r.Font.Bold = -1; $r.Font.Color.RGB = $fg
    $r.ParagraphFormat.Alignment = 2; $tf.VerticalAnchor = 3
  }
  return $sh
}
# An open circle: corner line-art.
function Add-Ring($s, $x, $y, $d, $color, $weight) {
  $sh = $s.Shapes.AddShape(9, [single]$x, [single]$y, [single]$d, [single]$d); $sh.Fill.Visible = 0; $sh.Shadow.Visible = 0
  $sh.Line.Visible = -1; $sh.Line.ForeColor.RGB = $color; $sh.Line.Weight = [single]$weight
  return $sh
}
# One of the portfolio's own line icons, as a drawing. $col: plum, amber, aub or cream.
function Add-Icon($s, [string]$key, $x, $y, $size, [string]$col = 'plum') {
  $p = Join-Path $Deck.Icons "$key-$col.svg"
  if (-not (Test-Path $p)) { throw "no icon $key-$col in $($Deck.Icons): check the key, or run node design/system/deck-icons.js" }
  return $s.Shapes.AddPicture($p, 0, -1, [single]$x, [single]$y, [single]$size, [single]$size)
}
# Text inside a shape, centred both ways by default.
function Set-ShapeText($sh, [string]$text, $size, $color, [switch]$Bold, $align = 2, $spacing = 0) {
  $tf = $sh.TextFrame; $tf.MarginLeft = 4; $tf.MarginRight = 4; $tf.MarginTop = 0; $tf.MarginBottom = 0; $tf.WordWrap = -1
  $r = $tf.TextRange; $r.Text = $text; $r.Font.Name = $FONT; $r.Font.Size = [single]$size; $r.Font.Color.RGB = $color
  if ($Bold) { $r.Font.Bold = -1 } else { $r.Font.Bold = 0 }
  $r.ParagraphFormat.Alignment = $align; $tf.VerticalAnchor = 3
  if ($spacing -ne 0) { $sh.TextFrame2.TextRange.Font.Spacing = [single]$spacing }
}

# ---- components -------------------------------------------------------------------------------

# A blank for our team to fill: amber, dashed, named FILL - <name> so the Selection Pane lists it.
function Add-Blank($s, $x, $y, $w, $h, [string]$name, $size = 20) {
  $sh = $s.Shapes.AddShape(5, [single]$x, [single]$y, [single]$w, [single]$h)
  $sh.Adjustments.Item(1) = 0.18
  $sh.Fill.Solid(); $sh.Fill.ForeColor.RGB = $BLANK; $sh.Shadow.Visible = 0
  $sh.Line.Visible = -1; $sh.Line.ForeColor.RGB = $AMBTXT; $sh.Line.Weight = 1.25; $sh.Line.DashStyle = 4
  Set-ShapeText $sh '[ fill in ]' $size $AMBTXT -Bold
  $sh.Name = "FILL - $name"
  return $sh
}
# A figure still to be filled: a blank with its caption beneath.
function Add-Stat($s, $x, $y, $w, [string]$caption, [string]$name, $bh = 48, $ccolor = $MUTED) {
  [void](Add-Blank $s $x $y $w $bh $name)
  [void](Add-Text $s $x ($y + $bh + 6) $w 36 $caption 13 $ccolor)
}
# A figure: the value in a box, its caption beneath.
function Add-Fig($s, $x, $y, $w, [string]$value, [string]$caption, $bh = 48, $fill = $WHITE, $size = 22) {
  $sh = Add-Box $s $x $y $w $bh $fill $LINE 0.18
  Set-ShapeText $sh $value $size $AUB -Bold
  [void](Add-Text $s $x ($y + $bh + 6) $w 36 $caption 13 $MUTED)
}
# The band of steps: chevrons, alternating aubergine and plum, the last in amber. Returns the pitch
# for a card beneath each step, spanning the band's full width: x = $x + $i * $pitch, width $pitch - 10.
function Add-Chevrons($s, $x, $y, $w, $h, [string[]]$labels, $size = 11) {
  $n = $labels.Length; $depth = 0.4 * $h; $pitch = ($w - $depth + 3) / $n
  for ($i = 0; $i -lt $n; $i++) {
    $type = 52; if ($i -eq 0) { $type = 51 }
    $sh = $s.Shapes.AddShape($type, [single]($x + $i * $pitch), [single]$y, [single]($pitch + $depth - 3), [single]$h)
    $sh.Adjustments.Item(1) = 0.4; $sh.Line.Visible = 0; $sh.Shadow.Visible = 0; $sh.Fill.Solid()
    $fill = $AUB; if ($i % 2 -eq 1) { $fill = $PLUM }; $fg = $CREAM
    if ($i -eq $n - 1) { $fill = $AMBER; $fg = $AUB }
    $sh.Fill.ForeColor.RGB = $fill
    Set-ShapeText $sh $labels[$i].ToUpper() $size $fg -Bold 2 1.2
  }
  return (($w + 10) / $n)
}
# The closing band, full width: aubergine, an amber slanted end, an icon, a line whose $tail is in
# amber, and an optional smaller line beneath ($text; give the band 60 points or more for it).
function Add-Band($s, $y, $h, [string]$icon, [string]$head, [string]$tail = '', [string]$text = '') {
  [void](Add-Box $s 48 $y 864 $h $AUB $null 0.12)
  [void](Add-Poly $s @(872, $y, 912, $y, 912, ($y + $h), 852, ($y + $h), 872, $y) $AMBER)
  [void](Add-Icon $s $icon 66 ($y + ($h - 22) / 2) 22 'amber')
  $hy = $y; $hh = $h; if ($text -ne '') { $hy = $y + 8; $hh = 22 }
  $b = Add-Text $s 102 $hy 740 $hh ($head + $tail) 16 $CREAM -Bold -anchor 3
  if ($tail -ne '') { $b.TextFrame.TextRange.Characters($head.Length + 1, $tail.Length).Font.Color.RGB = $AMBER }
  if ($text -ne '') { [void](Add-Text $s 102 ($y + 32) 740 ($h - 38) $text 12 $CREAM) }
}
# A card: a white box (aubergine with -Dark), an icon, a heading beside it, and the body beneath.
# Returns the body's text box.
function Add-Card($s, $x, $y, $w, $h, [string]$icon, [string]$head, [string]$body, [switch]$Dark, $bsize = 15) {
  $fill = $WHITE; $hc = $PLUM; $bc = $INK; $ln = $LINE; $ic = 'plum'
  if ($Dark) { $fill = $AUB; $hc = $CREAM; $bc = $CREAM; $ln = $null; $ic = 'amber' }
  [void](Add-Box $s $x $y $w $h $fill $ln)
  [void](Add-Icon $s $icon ($x + 18) ($y + 16) 26 $ic)
  [void](Add-Text $s ($x + 54) ($y + 16) ($w - 72) 26 $head 17 $hc -Bold -anchor 3)
  return (Add-Text $s ($x + 18) ($y + 54) ($w - 36) ($h - 64) $body $bsize $bc)
}
# A diagram's node: a white box with a plum border, a heading and a smaller line; -Engine for the
# solid plum one in the middle.
function Add-Node($s, $x, $y, $w, $h, [string]$head, [string]$sub = '', [switch]$Engine) {
  if ($Engine) { $b = Add-Box $s $x $y $w $h $PLUM $null 0.1; Set-ShapeText $b $head 17 $CREAM -Bold; return }
  [void](Add-Box $s $x $y $w $h $WHITE $PLUM 0.1)
  [void](Add-Text $s $x ($y + 10) $w 22 $head 15 $AUB -Bold -align 2)
  [void](Add-Text $s $x ($y + 34) $w 20 $sub 12 $MUTED -align 2)
}
# A diagram's arrow: plum, dashed, from x1,y1 to x2,y2.
function Add-Arrow($s, $x1, $y1, $x2, $y2) {
  $c = $s.Shapes.AddConnector(1, [single]$x1, [single]$y1, [single]$x2, [single]$y2)
  $c.Line.ForeColor.RGB = $PLUM; $c.Line.Weight = 1.5; $c.Line.DashStyle = 4; $c.Line.EndArrowheadStyle = 2
}

# ---- slides -----------------------------------------------------------------------------------

# A slide: paper (aubergine with -Dark), the small-capitals line and double rule above the title,
# corner line-art, and the footer band (logo, the line from Get-DeckFooter, the page number in the
# amber corner). -Bare leaves out all but the title; -NoNumber the page number. $notes: speaker's notes.
function New-Slide([string]$eyebrow, [string]$title, [switch]$Dark, [switch]$Bare, [switch]$NoNumber, [string]$notes = '') {
  $s = $script:DeckPres.Slides.Add($script:DeckPres.Slides.Count + 1, 11)
  $num = $script:DeckPres.Slides.Count
  $s.FollowMasterBackground = 0; $s.Background.Fill.Solid()
  if ($Dark) { $s.Background.Fill.ForeColor.RGB = $AUB } else { $s.Background.Fill.ForeColor.RGB = $PAPER }
  $fg = $AUB; if ($Dark) { $fg = $CREAM }
  $t = $s.Shapes.Title
  $t.TextFrame.MarginLeft = 0; $t.TextFrame.MarginTop = 0; $t.TextFrame.MarginBottom = 0; $t.TextFrame.VerticalAnchor = 3; $t.TextFrame.WordWrap = -1
  $r = $t.TextFrame.TextRange; $r.Text = $title; $r.Font.Name = $FONT; $r.Font.Size = 28; $r.Font.Bold = -1; $r.Font.Color.RGB = $fg
  $r.ParagraphFormat.Alignment = 1
  $t.Left = 48; $t.Top = 52; $t.Width = 800; $t.Height = 48
  if (-not $Bare) {
    # corner line-art, two kinds by turn
    if ($num % 2 -eq 0) {
      [void](Add-Poly $s @(676, 0, 716, 32, 960, 32) $null $AMBER 2.5)
      [void](Add-Ring $s 892 54 28 $AMBER 4)
    } else {
      [void](Add-Ring $s 884 -56 112 $AMBER 4)
      [void](Add-Dot $s 858 36 10 $AMBER)
    }
    # the small-capitals line and the double rule
    $ec = $AMBTXT; if ($Dark) { $ec = $AMBER }
    [void](Add-Text $s 48 22 700 14 $eyebrow.ToUpper() 10 $ec -Bold -spacing 2)
    foreach ($ry in 41, 44.6) { [void](Add-Rect $s 48 $ry 20 1.8 $fg); [void](Add-Rect $s 73 $ry 67 1.8 $AMBER) }
    # the footer band
    [void](Add-Rect $s 0 500 960 40 $AUB)
    if ($Dark) { [void](Add-Rect $s 0 500 960 1 $PLUM) }
    [void]$s.Shapes.AddPicture($Deck.Logo, 0, -1, 48, 507, 59.6, 26)
    [void](Add-Text $s 118 508 120 24 ('DIBON' + $cr + 'CONSULTING') 7.5 $CREAM -Bold -anchor 3 -spacing 2)
    $f = Add-Text $s 250 512 580 16 (Get-DeckFooter) 9 $SOFT -align 3 -anchor 3
    Set-StatusColour $f $AMBER
    [void](Add-Poly $s @(872, 500, 960, 500, 960, 540, 844, 540, 872, 500) $AMBER)
    if (-not $NoNumber) { [void](Add-Text $s 876 510 70 20 ([string]$num) 13 $AUB -Bold -align 2 -anchor 3) }
  }
  if ($notes -ne '') { $s.NotesPage.Shapes.Placeholders.Item(2).TextFrame.TextRange.Text = $notes }
  return $s
}
# The cover: aubergine, the logo, a kicker with the date, the title large, a line for whom it is
# prepared, the amber ring, and the number, version and status at the foot.
function New-Cover([string]$title, [string]$kicker, [string]$subtitle = '', [string]$notes = '') {
  $s = New-Slide '' $title -Dark -Bare -notes $notes
  $t = $s.Shapes.Title; $t.Top = 196; $t.Height = 120; $t.Width = 640; $t.TextFrame.TextRange.Font.Size = 44
  [void](Add-Ring $s 700 270 420 $AMBER 2.5)
  [void](Add-Dot $s 706 300 22 $AMBER)
  [void](Add-Poly $s @(676, 0, 716, 32, 960, 32) $null $AMBER 2.5)
  [void]$s.Shapes.AddPicture($Deck.Logo, 0, -1, 48, 40, 150, 65.4)
  $k = $DeckDay.ToString('d MMMM yyyy', $DeckInvariant).ToUpper()
  if ($kicker) { $k = $kicker.ToUpper() + "  |  " + $k }
  [void](Add-Text $s 48 160 600 20 $k 13 $AMBER -Bold -spacing 1.5)
  if ($subtitle) { [void](Add-Text $s 48 330 620 30 $subtitle 20 $CREAM) }
  $parts = @('Dibon Consulting', 'Nairobi', '+254 792 745 509', (Get-DeckMark))
  if ($Deck.Classification) { $parts += $Deck.Classification }
  $b = Add-Text $s 48 490 620 18 ($parts -join "  $dot  ") 11 $SOFT
  Set-StatusColour $b $AMBER
  return $s
}
# The last slide, hidden: every blank in the deck (each shape named FILL - ...), by slide.
function Add-BlanksSlide([string]$eyebrow = 'For our own team', [string]$title = 'Before the meeting: the blanks to fill') {
  $rows = @()
  for ($i = 1; $i -le $script:DeckPres.Slides.Count; $i++) {
    $sl = $script:DeckPres.Slides.Item($i); $names = @()
    foreach ($sh in $sl.Shapes) { if ($sh.Name -like 'FILL - *') { $names += $sh.Name.Substring(7) } }
    if ($names.Count -gt 0) {
      $st = ''; if ($sl.Shapes.HasTitle) { $st = $sl.Shapes.Title.TextFrame.TextRange.Text }
      $rows += , @($i, $st, $names)
    }
  }
  $s = New-Slide $eyebrow $title -NoNumber
  $s.SlideShowTransition.Hidden = -1
  [void](Add-Text $s 48 106 864 40 'This slide is hidden and does not show when presenting. Every blank is amber and reads [ fill in ]: click it and type. The Selection Pane (Home, Arrange) lists each one under a name starting FILL.' 13 $MUTED)
  if ($rows.Count -eq 0) { [void](Add-Text $s 48 160 864 24 'No blanks are left in this deck.' 16 $AUB -Bold) }
  $pitch = [math]::Min(60, 296 / [math]::Max(1, $rows.Count)); $y = 152
  foreach ($row in $rows) {
    $rh = $pitch - 6; $n = $row[2].Count; $word = 'blanks'; if ($n -eq 1) { $word = 'blank' }
    [void](Add-Box $s 48 $y 864 $rh $WHITE $LINE 0.12)
    [void](Add-Text $s 64 $y 70 $rh ('Slide ' + $row[0]) 14 $AMBTXT -Bold -anchor 3)
    [void](Add-Text $s 140 $y 290 $rh $row[1] 13 $PLUM -Bold -anchor 3)
    [void](Add-Text $s 446 $y 450 $rh ("$n ${word}: " + ($row[2] -join '; ')) 13 $INK -anchor 3)
    $y += $pitch
  }
  [void](Add-Text $s 48 458 864 34 'Before presenting, check that no amber is left: fill each blank, or delete it and its caption.' 13 $AUB -Bold)
  return $s
}

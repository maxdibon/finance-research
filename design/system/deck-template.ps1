# deck-template.ps1 - the example deck: nine slides, each showing one of deck.ps1's components in
# Dibon's house look. Every word comes from its Markdown copy, docs/marketing/deck-template.md; this
# file holds only the layout (design system section 7, "What leaves Dibon"). Copy both to start a
# new deck, keep the components the meeting needs, and keep a real deck's copy (it carries a
# customer's names or figures) in the customer's folder under clients/, which git ignores. Needs
# Microsoft PowerPoint on the machine.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File design/system/deck-template.ps1 -Out build/deck/template.pptx -Render build/deck/png
#
#   -Out      the .pptx to write; left out, build/deck/<the file name design system section 7 gives it>.pptx
#   -Render   a folder to export every slide to as PNG (s01.png ...): look at each one before sending
#   -Pdf      also save the PDF, the copy that leaves, beside the .pptx
#   -Copy     the Markdown copy to read; left out, docs/marketing/deck-template.md
#
# The deck's number, version, status, who it is for, date, classification and title are the copy's
# "## Deck" section, and follow design system section 7: a deck is DC-FS-DK-<type>-<serial>, MTG for
# a meeting; it says "draft" in its footer and file name until it is issued. ASCII only in this file.
param([string]$Out, [string]$Render, [switch]$Pdf, [string]$Copy)

# deck.ps1, found from wherever in the repository this copy sits; the words, from the copy.
$dir = $PSScriptRoot
while ($dir -and -not (Test-Path (Join-Path $dir 'design\system\deck.ps1'))) { $dir = Split-Path $dir -Parent }
if (-not $dir) { throw 'design/system/deck.ps1 not found above this script' }
$DeckCopy = $Copy
if (-not $DeckCopy) { $DeckCopy = Join-Path $dir 'docs\marketing\deck-template.md' }
. (Join-Path $dir 'design\system\deck.ps1')

[void](Start-Deck)
try {

# 1 - the cover
[void](New-Cover (Get-CopyText 'Cover' 'Title') (Get-CopyText 'Cover' 'Kicker') (Get-CopyText 'Cover' 'Subtitle') -notes (Get-CopyText 'Cover' 'Notes'))

# 2 - cards with icons, two by two; the last is dark
$k = 'Cards and icons'
$s = New-Slide $k (Get-CopyText $k 'Title') -notes (Get-CopyText $k 'Notes')
$cards = Get-CopyItems $k 4
for ($i = 0; $i -lt 4; $i++) {
  $c = $cards[$i]; $x = 48 + ($i % 2) * 438; $y = 118 + [math]::Floor($i / 2) * 180
  [void](Add-Card $s $x $y 426 168 (Get-ItemText $c 'Icon') $c.title (Get-ItemText $c 'Body') -Dark:($i -eq 3))
}

# 3 - a band of steps, with cards beneath and a closing band
$k = 'A band of steps'
$s = New-Slide $k (Get-CopyText $k 'Title')
$steps = Get-CopyItems $k 4
$p = Add-Chevrons $s 48 124 864 36 @($steps | ForEach-Object { $_.title })
for ($i = 0; $i -lt 4; $i++) {
  $x = 48 + $i * $p
  [void](Add-Box $s $x 174 ($p - 10) 200 $WHITE $LINE)
  [void](Add-Icon $s (Get-ItemText $steps[$i] 'Icon') ($x + 16) 190 28 'plum')
  [void](Add-Text $s ($x + 16) 232 ($p - 42) 110 (Get-ItemText $steps[$i] 'Body') 15 $INK)
}
$band = Get-CopyPair $k 'Band'
Add-Band $s 398 50 (Get-CopyText $k 'Band icon') ($band[0] + ' ') $band[1]

# 4 - figures, with one blank
$k = 'Figures'
$s = New-Slide $k (Get-CopyText $k 'Title') -notes (Get-CopyText $k 'Notes')
[void](Add-Text $s 48 120 410 24 (Get-CopyText $k 'List heading') 18 $PLUM -Bold)
[void](Add-Bullets $s 48 156 410 300 (Get-CopyList $k 'List'))
[void](Add-Box $s 496 114 416 372 $WHITE $LINE 0.04)
[void](Add-Text $s 520 128 370 24 (Get-CopyText $k 'Box heading') 18 $PLUM -Bold)
$figs = Get-CopyList $k 'Figures' 5
for ($i = 0; $i -lt 5; $i++) {
  $f = Split-CopyPair $figs[$i] ': '; $size = 22; if ($f[0].Length -gt 8) { $size = 18 }
  Add-Fig $s (520 + ($i % 2) * 190) (162 + [math]::Floor($i / 2) * 96) 172 $f[0] $f[1] 48 $PAPER $size
}
$stat = Get-CopyPair $k 'Blank'
Add-Stat $s 710 354 172 $stat[0] $stat[1]
[void](Add-Text $s 520 446 370 34 (Get-CopyText $k 'Source') 12 $MUTED)

# 5 - two columns
$k = 'Two columns'
$s = New-Slide $k (Get-CopyText $k 'Title')
$cols = Get-CopyItems $k 2
for ($i = 0; $i -lt 2; $i++) {
  $c = $cols[$i]; $x = 48 + $i * 438
  [void](Add-Box $s $x 118 426 356 $WHITE $LINE 0.04)
  [void](Add-Icon $s (Get-ItemText $c 'Icon') ($x + 22) 136 30 'plum')
  [void](Add-Text $s ($x + 64) 134 340 16 (Get-ItemText $c 'Label') 10 $AMBTXT -Bold -spacing 2)
  [void](Add-Text $s ($x + 64) 150 340 26 $c.title 20 $PLUM -Bold)
  [void](Add-Bullets $s ($x + 22) 200 384 250 (Get-ItemList $c 'Points'))
}

# 6 - a diagram of nodes and arrows: two sources, one engine, two outcomes
$k = 'A diagram'
$s = New-Slide $k (Get-CopyText $k 'Title') -notes (Get-CopyText $k 'Notes')
$n = Get-CopyItems $k 4
Add-Node $s 72 150 236 62 $n[0].title (Get-ItemText $n[0] 'Sub')
Add-Node $s 72 290 236 62 $n[1].title (Get-ItemText $n[1] 'Sub')
Add-Node $s 372 216 216 70 (Get-CopyText $k 'Engine') -Engine
Add-Node $s 652 150 236 62 $n[2].title (Get-ItemText $n[2] 'Sub')
Add-Node $s 652 290 236 62 $n[3].title (Get-ItemText $n[3] 'Sub')
Add-Arrow $s 308 181 372 241
Add-Arrow $s 308 321 372 261
Add-Arrow $s 588 241 652 181
Add-Arrow $s 588 261 652 321
[void](Add-Text $s 48 392 864 60 (Get-CopyText $k 'Caption') 14 $INK)

# 7 - two parts, the first dark, and a closing band with a smaller line
$k = 'A closing band'
$s = New-Slide $k (Get-CopyText $k 'Title')
$parts = Get-CopyItems $k 2
[void](Add-Box $s 48 118 396 206 $AUB $null 0.05)
[void](Add-Icon $s (Get-ItemText $parts[0] 'Icon') 72 136 28 'amber')
[void](Add-Text $s 112 142 300 16 (Get-ItemText $parts[0] 'Label') 10 $AMBER -Bold -spacing 2)
[void](Add-Text $s 72 180 348 44 $parts[0].title 32 $CREAM -Bold)
[void](Add-Text $s 72 238 348 70 (Get-ItemText $parts[0] 'Body') 16 $CREAM)
[void](Add-Dot $s 456 197 48 $AMBER '+' $AUB 26)
[void](Add-Box $s 516 118 396 206 $WHITE $LINE 0.05)
[void](Add-Icon $s (Get-ItemText $parts[1] 'Icon') 540 136 28 'plum')
[void](Add-Text $s 580 142 300 16 (Get-ItemText $parts[1] 'Label') 10 $AMBTXT -Bold -spacing 2)
[void](Add-Text $s 540 180 348 44 $parts[1].title 32 $PLUM -Bold)
[void](Add-Text $s 540 238 348 70 (Get-ItemText $parts[1] 'Body') 16 $INK)
$band = Get-CopyPair $k 'Band'
Add-Band $s 352 70 (Get-CopyText $k 'Band icon') ($band[0] + ' ') $band[1] (Get-CopyText $k 'Band line')

# 8 - next steps, dark
$k = 'Next steps'
$s = New-Slide $k (Get-CopyText $k 'Title') -Dark -notes (Get-CopyText $k 'Notes')
[void](Add-Text $s 48 118 400 26 (Get-CopyText $k 'Needs heading') 20 $AMBER -Bold)
[void](Add-Bullets $s 48 156 430 320 (Get-CopyList $k 'Needs') 16 $CREAM $AMBER)
[void](Add-Text $s 520 118 392 26 (Get-CopyText $k 'Next heading') 20 $AMBER -Bold)
$next = Get-CopyList $k 'Next' 3
for ($i = 0; $i -lt 3; $i++) {
  $y = 158 + $i * 102; $step = Split-CopyPair $next[$i] ': '
  [void](Add-Dot $s 520 $y 36 $AMBER ([string]($i + 1)) $AUB 18)
  [void](Add-Text $s 570 ($y + 4) 342 26 $step[0] 17 $CREAM -Bold)
  [void](Add-Blank $s 570 ($y + 38) 220 38 $step[1] 16)
}

# 9 - the hidden slide: every blank above, by slide
[void](Add-BlanksSlide)

Save-Deck $Out $Render -Pdf:$Pdf
} finally { Close-Deck }

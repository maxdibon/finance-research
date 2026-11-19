# deck-template.ps1 - the example deck: nine slides, each showing one of deck.ps1's components in
# Dibon's house look. Copy it to start a new deck, keep the components the meeting needs, and put
# the copy (and anything carrying a customer's names or figures) under clients/ or build/, which git
# ignores; this file holds only made-up words. Needs Microsoft PowerPoint on the machine.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File design/system/deck-template.ps1 -Out build/deck/template.pptx -Render build/deck/png
#
#   -Out      the .pptx to write; left out, build/deck/<the file name design system section 7 gives it>.pptx
#   -Render   a folder to export every slide to as PNG (s01.png ...): look at each one before sending
#
# The deck's number, version, status and file name follow design system section 7
# (docs/company/design-system.md): a deck is DC-FS-DK-<type>-<serial>, MTG for a meeting; it says
# "draft" in its footer and its file name until it is issued; what leaves is a PDF, never the .pptx.
# ASCII only in this file.
param([string]$Out, [string]$Render)

# The deck's settings: everything the footer, the cover and the file name say.
$Deck = @{
  Number = 'DC-FS-DK-MTG-000'          # a real deck takes the next serial from the document register
  Version = '1.0'
  Status = 'draft'                     # draft, internal or shared; issued when it goes out
  For = '<Organisation>'
  Date = '2026-11-19'                  # year first
  Classification = 'Confidential'
  Title = 'Meeting deck template'
}

# deck.ps1, found from wherever in the repository this copy sits.
$dir = $PSScriptRoot
while ($dir -and -not (Test-Path (Join-Path $dir 'design\system\deck.ps1'))) { $dir = Split-Path $dir -Parent }
if (-not $dir) { throw 'design/system/deck.ps1 not found above this script' }
. (Join-Path $dir 'design\system\deck.ps1')

[void](Start-Deck)
try {

# 1 - the cover
[void](New-Cover 'A title for the meeting, in one line or two' 'Meeting' "Prepared for $($Deck.For)" -notes 'Speaker''s notes go here: what to say, and what to check before presenting.')

# 2 - cards with icons
$s = New-Slide 'Cards and icons' 'Four cards, one idea on each' -notes 'Cards are 426 by 168 points, two by two, with 12 points between.'
[void](Add-Card $s 48 118 426 168 'people' 'Who it is for' 'One idea per card, in the reader''s own words. Two or three lines of body text sit well at 15 points.')
[void](Add-Card $s 486 118 426 168 'layers' 'What it brings together' 'An icon from the portfolio''s set beside each heading, in plum on white.')
[void](Add-Card $s 48 298 426 168 'compass' 'Where it is going' 'Say what the reader is working towards, never what is wrong with what they have.')
[void](Add-Card $s 486 298 426 168 'chat' 'What we heard' 'A dark card, with -Dark, draws the eye to the one that matters most.' -Dark)

# 3 - a band of steps, with cards beneath and a closing band
$s = New-Slide 'A band of steps' 'Four steps, and a card beneath each'
$p = Add-Chevrons $s 48 124 864 36 @('First', 'Second', 'Third', 'Today')
$steps = @(
  @('log', 'The first step, in a sentence or two.'),
  @('recon', 'The second step. Each card lines up with its chevron.'),
  @('chat', 'The third step, said plainly.'),
  @('route', 'Where we are today, in amber at the end of the band.')
)
for ($i = 0; $i -lt 4; $i++) {
  $x = 48 + $i * $p
  [void](Add-Box $s $x 174 ($p - 10) 200 $WHITE $LINE)
  [void](Add-Icon $s $steps[$i][0] ($x + 16) 190 28 'plum')
  [void](Add-Text $s ($x + 16) 232 ($p - 42) 110 $steps[$i][1] 15 $INK)
}
Add-Band $s 398 50 'route' 'A closing band carries the line to remember, ' 'its second half in amber.'

# 4 - figures, with one blank
$s = New-Slide 'Figures' 'Figures worth reading at a glance' -notes 'Every figure here is made up. A figure we do not have yet is a blank, never a guess.'
[void](Add-Text $s 48 120 410 24 'A list beside the figures' 18 $PLUM -Bold)
[void](Add-Bullets $s 48 156 410 300 @(
  'Bullets in amber, one point to a line',
  'Short enough to read while someone speaks',
  'The figures on the right, each with its caption',
  'Totals only: no single person or transaction'))
[void](Add-Box $s 496 114 416 372 $WHITE $LINE 0.04)
[void](Add-Text $s 520 128 370 24 'An example, with made-up figures' 18 $PLUM -Bold)
Add-Fig $s 520 162 172 '12' 'files received' 48 $PAPER
Add-Fig $s 710 162 172 '48,000' 'records compared' 48 $PAPER
Add-Fig $s 520 258 172 '90%' 'matched on the first run' 48 $PAPER
Add-Fig $s 710 258 172 '2,400' 'left to review' 48 $PAPER
Add-Fig $s 520 354 172 'About 10 minutes' 'for one run' 48 $PAPER 18
Add-Stat $s 710 354 172 'for the same work today' 'the time the same work takes today'
[void](Add-Text $s 520 446 370 34 'A line beneath the figures says where they come from.' 12 $MUTED)

# 5 - two columns
$s = New-Slide 'Two columns' 'Two things side by side'
$cols = @(
  @(48, 'plug', 'PART ONE', 'The first column', @('A label in small capitals above the heading', 'Bullets beneath, three or four of them', 'The same width as its neighbour')),
  @(486, 'store', 'PART TWO', 'The second column', @('Say what the reader gains', 'Keep each line short', 'Leave room at the foot of the box', 'A fourth point, if it earns its place'))
)
foreach ($c in $cols) {
  $x = $c[0]
  [void](Add-Box $s $x 118 426 356 $WHITE $LINE 0.04)
  [void](Add-Icon $s $c[1] ($x + 22) 136 30 'plum')
  [void](Add-Text $s ($x + 64) 134 340 16 $c[2] 10 $AMBTXT -Bold -spacing 2)
  [void](Add-Text $s ($x + 64) 150 340 26 $c[3] 20 $PLUM -Bold)
  [void](Add-Bullets $s ($x + 22) 200 384 250 $c[4])
}

# 6 - a diagram of nodes and arrows
$s = New-Slide 'A diagram' 'Two sides feed one engine' -notes 'Nodes are 236 by 62 points; the arrows run from the middle of one edge to the next.'
Add-Node $s 72 150 236 62 'The first source' 'by file or by API'
Add-Node $s 72 290 236 62 'The second source' 'from the organisation''s own records'
Add-Node $s 372 216 216 70 'The engine' -Engine
Add-Node $s 652 150 236 62 'One outcome' 'traced on both sides'
Add-Node $s 652 290 236 62 'The other outcome' 'each with its evidence'
Add-Arrow $s 308 181 372 241
Add-Arrow $s 308 321 372 261
Add-Arrow $s 588 241 652 181
Add-Arrow $s 588 261 652 321
[void](Add-Text $s 48 392 864 60 'A diagram explains faster than a paragraph where things move from one place to another. Plum lines, dashed arrows, one engine in solid plum; a caption beneath says what the reader should take from it.' 14 $INK)

# 7 - two parts, and a closing band with a smaller line
$s = New-Slide 'A closing band' 'Two parts, and the line to remember'
[void](Add-Box $s 48 118 396 206 $AUB $null 0.05)
[void](Add-Icon $s 'server' 72 136 28 'amber')
[void](Add-Text $s 112 142 300 16 'THE FIRST' 10 $AMBER -Bold -spacing 2)
[void](Add-Text $s 72 180 348 44 'One part' 32 $CREAM -Bold)
[void](Add-Text $s 72 238 348 70 'What the first part covers, in a sentence.' 16 $CREAM)
[void](Add-Dot $s 456 197 48 $AMBER '+' $AUB 26)
[void](Add-Box $s 516 118 396 206 $WHITE $LINE 0.05)
[void](Add-Icon $s 'recon' 540 136 28 'plum')
[void](Add-Text $s 580 142 300 16 'THE SECOND' 10 $AMBTXT -Bold -spacing 2)
[void](Add-Text $s 540 180 348 44 'Another part' 32 $PLUM -Bold)
[void](Add-Text $s 540 238 348 70 'What the second part covers, in a sentence.' 16 $INK)
Add-Band $s 352 70 'shield' 'The band closes the page: ' 'one line, its end in amber.' 'A smaller line beneath it, when the band needs one. Made in Nairobi.'

# 8 - next steps, dark
$s = New-Slide 'Next steps' 'What we need, and what happens next' -Dark -notes 'Agree one owner on each side before leaving the room.'
[void](Add-Text $s 48 118 400 26 "From $($Deck.For)" 20 $AMBER -Bold)
[void](Add-Bullets $s 48 156 430 320 @(
  'The first thing we need, in a line',
  'The second thing, said plainly',
  'One owner on each side',
  'Anything still to come') 16 $CREAM $AMBER)
[void](Add-Text $s 520 118 392 26 'Next' 20 $AMBER -Bold)
$next = @(@('The first step starts', 'the start of the first step'), @('Our written proposal follows', 'the date of the proposal'), @('We review it together', 'the date of the review'))
for ($i = 0; $i -lt 3; $i++) {
  $y = 158 + $i * 102
  [void](Add-Dot $s 520 $y 36 $AMBER ([string]($i + 1)) $AUB 18)
  [void](Add-Text $s 570 ($y + 4) 342 26 $next[$i][0] 17 $CREAM -Bold)
  [void](Add-Blank $s 570 ($y + 38) 220 38 $next[$i][1] 16)
}

# 9 - the hidden slide: every blank above, by slide
[void](Add-BlanksSlide)

Save-Deck $Out $Render
} finally { Close-Deck }

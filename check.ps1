$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

$files = @('index.html', 'data-routes.js', 'data-stages.js', 'data-reference.js')
$allContent = ($files | ForEach-Object { Get-Content (Join-Path $root $_) -Raw -Encoding UTF8 }) -join "`n"

# 1. Collect all IDs
$ids = [System.Collections.Generic.HashSet[string]]::new()
foreach ($m in [regex]::Matches($allContent, '(?:id\s*[:=]\s*["'']([^"'']+)["''])')) {
  [void]$ids.Add($m.Groups[1].Value)
}
# Also collect renderStage / entry("id", ...) calls
foreach ($m in [regex]::Matches($allContent, 'entry\(\s*["'']([^"'']+)["'']')) {
  [void]$ids.Add($m.Groups[1].Value)
}

# 2. Check all internal #hrefs
$brokenLinks = @()
foreach ($m in [regex]::Matches($allContent, 'href="#([^"]+)"')) {
  $target = $m.Groups[1].Value
  if ($target -notmatch '^\$\{' -and -not $ids.Contains($target)) {
    $brokenLinks += $target
  }
}

# 3. Check all img src="./..." exist and are in sw.js
$swContent = Get-Content (Join-Path $root 'sw.js') -Raw -Encoding UTF8
$missingImgs = @()
$uncachedImgs = @()
foreach ($m in [regex]::Matches($allContent, 'src="\.\/([^"]+)"')) {
  $rel = $m.Groups[1].Value
  if (-not (Test-Path (Join-Path $root $rel))) {
    $missingImgs += $rel
  }
  if ($swContent -notmatch [regex]::Escape($rel)) {
    $uncachedImgs += $rel
  }
}

# 4. Check forbidden/leaked strings
$leaks = @()
foreach ($pat in @('stage-abb-', '语荻', 'OP10', 'OP20', 'OP30', 'OP40', 'OP50', 'OP60', 'product-figure')) {
  if ($allContent -match $pat) {
    $leaks += $pat
  }
}

Write-Host "IDs collected: $($ids.Count)"
if ($brokenLinks.Count -gt 0) { Write-Error "Broken internal links: $($brokenLinks -join ', ')" }
if ($missingImgs.Count -gt 0) { Write-Error "Missing images: $($missingImgs -join ', ')" }
if ($uncachedImgs.Count -gt 0) { Write-Error "Uncached images in sw.js: $($uncachedImgs -join ', ')" }
if ($leaks.Count -gt 0) { Write-Error "Forbidden/leaked strings found: $($leaks -join ', ')" }

Write-Host "ALL CHECKS PASSED!"

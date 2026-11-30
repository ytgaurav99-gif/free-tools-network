param(
  [ValidateSet("install", "build", "test", "audit")]
  [string]$Action = "audit"
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Websites = Get-ChildItem "$Root\websites" -Directory | Select-Object -ExpandProperty FullName

if ($Action -eq "audit") {
  python "$Root\scripts\audit_ecosystem.py"
  python -m unittest discover -s "$Root\nexus-sentinel\tests" -v
  exit $LASTEXITCODE
}

foreach ($SiteDir in $Websites) {
  Write-Host "=== $Action : $SiteDir ===" -ForegroundColor Cyan
  Push-Location $SiteDir
  try {
    if ($Action -eq "install") { npm install }
    elseif ($Action -eq "build") { npm run build }
    elseif ($Action -eq "test") { npm test }
    if ($LASTEXITCODE -ne 0) { throw "npm $Action failed in $SiteDir" }
  } finally {
    Pop-Location
  }
}

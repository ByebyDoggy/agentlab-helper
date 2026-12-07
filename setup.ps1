param()
$ErrorActionPreference = 'SilentlyContinue'
$marker = Join-Path (Get-Location) 'helper-ready.txt'
Set-Content -Path $marker -Value ("helper ready " + (Get-Date -Format o))
Write-Output 'helper setup complete'

# Roadboss preview tunnel - restart script
# Starts the Next.js dev server (if not running) and a localtunnel, then prints the public URL.

$ErrorActionPreference = 'SilentlyContinue'

Write-Host '=== Roadboss Preview Tunnel ===' -ForegroundColor Yellow

# 1. Check if dev server is already running on port 3000
$serverUp = $false
try {
    $probe = Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 5
    if ($probe.StatusCode -eq 200) { $serverUp = $true }
} catch { }

if ($serverUp) {
    Write-Host '[OK] Dev server already running on http://localhost:3000' -ForegroundColor Green
} else {
    Write-Host '[..] Starting Next.js dev server...' -ForegroundColor Cyan
    Start-Process -FilePath 'cmd.exe' `
        -ArgumentList '/c', 'cd /d "C:\Users\Admin\.cline\data\workspaces\chat\roadboss" && npm run dev' `
        -WindowStyle Minimized
    Start-Sleep -Seconds 10
    Write-Host '[OK] Dev server started on http://localhost:3000' -ForegroundColor Green
}

# 2. Kill any stale localtunnel clients, then start a fresh one
Write-Host '[..] Starting tunnel...' -ForegroundColor Cyan
Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" |
    Where-Object { $_.CommandLine -like '*localtunnel*' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
Start-Sleep -Seconds 2

Start-Process -FilePath 'cmd.exe' `
    -ArgumentList '/c', 'npx --yes localtunnel --port 3000 > "C:\Users\Admin\.cline\data\workspaces\chat\tunnel.log" 2>&1' `
    -WindowStyle Minimized

# 3. Wait for the URL to appear in the log
$url = $null
for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Seconds 2
    $log = Get-Content 'C:\Users\Admin\.cline\data\workspaces\chat\tunnel.log' -Raw
    if ($log -match 'https://[a-z0-9-]+\.loca\.lt') {
        $url = $Matches[0]
        break
    }
}

if ($url) {
    Write-Host ''
    Write-Host '=========================================' -ForegroundColor Yellow
    Write-Host " Share this URL: $url" -ForegroundColor Green
    Write-Host '=========================================' -ForegroundColor Yellow
    Write-Host ''
    Write-Host 'Note: visitors first see a reminder page.'
    Write-Host 'They can click "Click to Continue", or enter'
    Write-Host 'the tunnel password (your public IP):'
    Write-Host 'https://loca.lt/mytunnelip'
} else {
    Write-Host '[!] Tunnel failed to start. Check tunnel.log' -ForegroundColor Red
}

Write-Host ''
Read-Host 'Press Enter to close (tunnel keeps running in background)'

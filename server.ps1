# Vegan Direction India - tiny local web server for the demo (no installs needed).
# Serves the "site" folder at http://localhost:8080 and opens your browser.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$site = [IO.Path]::GetFullPath((Join-Path $root 'site'))

$types = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8';
  '.json'='application/json; charset=utf-8'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg';
  '.svg'='image/svg+xml'; '.webp'='image/webp'; '.ico'='image/x-icon'; '.txt'='text/plain; charset=utf-8'; '.xml'='application/xml'
}

$listener = $null
foreach ($p in 8080..8090) {
  try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://localhost:$p/")
    $l.Start()
    $listener = $l; $port = $p; break
  } catch { }
}
if (-not $listener) { Write-Host 'Could not start the server: ports 8080-8090 are busy.' -ForegroundColor Red; exit 1 }

$url = "http://localhost:$port/index.html"
Write-Host ''
Write-Host '  Vegan Direction India demo is running' -ForegroundColor Yellow
Write-Host "  Open: $url" -ForegroundColor Green
Write-Host '  Try another language: add ?lang=mr (Marathi), ?lang=hi (Hindi), ?lang=ta (Tamil)...'
Write-Host '  Close this window (or press Ctrl+C) to stop.'
Write-Host ''
Start-Process $url

while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext()
    $req = $ctx.Request; $res = $ctx.Response
    $path = [Uri]::UnescapeDataString($req.Url.AbsolutePath)
    if ($path -eq '/' -or $path -eq '') { $path = '/index.html' }
    $full = [IO.Path]::GetFullPath((Join-Path $site ($path.TrimStart('/') -replace '/', '\')))
    $status = 200
    if (-not $full.StartsWith($site, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $full -PathType Leaf)) {
      $full = Join-Path $site '404.html'; $status = 404
    }
    $ext = [IO.Path]::GetExtension($full).ToLower()
    $bytes = [IO.File]::ReadAllBytes($full)
    $res.StatusCode = $status
    $res.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' })
    $res.Headers.Add('Cache-Control', 'no-cache')
    $res.ContentLength64 = $bytes.Length
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
    $res.OutputStream.Close()
    Write-Host ("{0}  {1}" -f $status, $req.Url.PathAndQuery)
  } catch {
    try { $ctx.Response.Abort() } catch { }
  }
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8080
$listener = $null

foreach ($tryPort in 8080, 8081, 8082, 8088, 8090) {
  $candidate = New-Object System.Net.HttpListener
  $candidate.Prefixes.Add("http://localhost:$tryPort/")
  try {
    $candidate.Start()
    $listener = $candidate
    $port = $tryPort
    break
  } catch {
    $candidate.Close()
  }
}

if (-not $listener) {
  Write-Host "Gagal membuka server lokal pada port 8080-8090." -ForegroundColor Red
  exit 1
}

$url = "http://localhost:$port/index.html"
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "  Website Pembelajaran Siklus Air Aktif!" -ForegroundColor Green
Write-Host "  Alamat: $url" -ForegroundColor Yellow
Write-Host "  Jangan tutup jendela ini selama mengajar." -ForegroundColor Gray
Write-Host "=================================================" -ForegroundColor Cyan

Start-Process $url

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.svg'  = 'image/svg+xml'
  '.ico'  = 'image/x-icon'
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = 'index.html' }

    $safeRel = $reqPath -replace '/', '\'
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $safeRel))

    if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $fullPath -PathType Leaf)) {
      $ctx.Response.StatusCode = 404
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      $ctx.Response.Close()
      continue
    }

    $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
    $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
    $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
    $ctx.Response.ContentLength64 = $fileBytes.Length
    $ctx.Response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
    $ctx.Response.Close()
  }
} finally {
  $listener.Stop()
  $listener.Close()
}

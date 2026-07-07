# Decode base64 files to PNGs in the current folder
$files = @('ci.png.b64','notas.png.b64','comprobante.png.b64')
foreach ($f in $files) {
  if (Test-Path $f) {
    $out = $f -replace '\.b64$',''
    Write-Output "Decoding $f -> $out"
    $b64 = Get-Content -Raw -Path $f
    [System.IO.File]::WriteAllBytes($out, [Convert]::FromBase64String($b64))
  } else {
    Write-Output "File $f not found"
  }
}
Write-Output "Done. You should now have ci.png, notas.png, comprobante.png"

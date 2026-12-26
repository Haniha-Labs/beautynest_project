Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$zipPath = "BeautyNest_Final_Project_Report_60_Pages.docx"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

$baseDir = (Get-Item 'report_build').FullName
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
$files = Get-ChildItem -Path $baseDir -Recurse -File

foreach ($file in $files) {
    $relPath = $file.FullName.Substring($baseDir.Length + 1).Replace('\', '/')
    $entry = $zip.CreateEntry($relPath, [System.IO.Compression.CompressionLevel]::Optimal)
    $inStream = $file.OpenRead()
    $outStream = $entry.Open()
    $inStream.CopyTo($outStream)
    $inStream.Close()
    $outStream.Close()
}
$zip.Dispose()

Write-Output "Successfully packaged $zipPath with standard forward-slash paths!"

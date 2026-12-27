$ErrorActionPreference = 'Stop'
function Read-StudioFile([string]$Name) {
    return [IO.File]::ReadAllText((Join-Path $PSScriptRoot $Name))
}
$html = Read-StudioFile 'index.html'
$html = $html.Replace('  <link rel="manifest" href="manifest.webmanifest">','')
$icon = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'assets\studio-96.png')))
$html = $html.Replace('assets/studio-96.png',"data:image/png;base64,$icon")
$css = Read-StudioFile 'styles.css'
$html = $html -replace '<link rel="stylesheet" href="styles.css[^"]*">', '<style>INLINE_STYLES</style>'
$html = $html.Replace('INLINE_STYLES',$css)
foreach ($file in @('patterns.js','prism.js','colour.js','response.js','wireless.js','app.js')) {
    $script = Read-StudioFile $file
    $tag = '<script src="' + [regex]::Escape($file) + '[^"]*"></script>'
    $html = ($html -replace $tag, '<script>INLINE_SCRIPT</script>').Replace('INLINE_SCRIPT',$script)
}
if ($html -match '<script src=|rel="stylesheet"') {throw 'Unexpected external dependency'}
$out = Join-Path $PSScriptRoot 'dist'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$version = (Read-StudioFile 'package.json' | ConvertFrom-Json).version
$portable = Join-Path $out "URX-Glow-Studio-$version"
[IO.File]::WriteAllText("$portable.html",$html,[Text.UTF8Encoding]::new($false))
if ($env:OS -eq 'Windows_NT') {
    $compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    & $compiler /nologo /target:winexe "/win32icon:$PSScriptRoot\assets\studio.ico" /optimize+ /reference:System.Windows.Forms.dll "/out:$portable.exe" "/resource:$portable.html,Studio.html" (Join-Path $PSScriptRoot 'windows\StudioLauncher.cs')
    if ($LASTEXITCODE -ne 0) { throw 'Portable Windows build failed' }
}

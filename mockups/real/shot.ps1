param([string]$page = 'desk', [string]$size = '1440,900', [int]$budget = 20000)
# Static render of mockups\real\<page>.html to <page>.png. WebGL runs on SwiftShader here (no GPU in headless).
$dir = 'G:\Kiroween2026\mockups'
$out = "$dir\real\$page.png"
$url = "`"file:///G:/Kiroween2026/mockups/real/$page.html`""
$a = @('--headless=new', "--user-data-dir=$dir\_chrome_profile_$page", '--no-first-run', '--disable-extensions', '--hide-scrollbars',
  '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--enable-webgl',
  "--window-size=$size", '--force-device-scale-factor=1', "--virtual-time-budget=$budget", "--screenshot=$out", $url)
if (Test-Path $out) { Remove-Item -LiteralPath $out }
$p = Start-Process -FilePath 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList $a -Wait -PassThru -RedirectStandardError "$dir\real\_err_$page.txt"
if (Test-Path $out) { "ok $out" } else { "failed (exit $($p.ExitCode))"; Get-Content "$dir\real\_err_$page.txt" -Tail 20 }
Remove-Item -LiteralPath "$dir\real\_err_$page.txt" -ErrorAction SilentlyContinue

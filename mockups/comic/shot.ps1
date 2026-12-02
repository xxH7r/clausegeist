param([string]$page = 'index', [string]$size = '1440,900')
$dir = 'G:\Kiroween2026\mockups'
$out = "$dir\comic\$page.png"
$url = "`"file:///G:/Kiroween2026/mockups/comic/$page.html`""
$a = @('--headless=new', "--user-data-dir=$dir\_chrome_profile", '--no-first-run', '--disable-extensions', '--hide-scrollbars',
  "--window-size=$size", '--force-device-scale-factor=1', '--virtual-time-budget=15000', "--screenshot=$out", $url)
$p = Start-Process -FilePath 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList $a -Wait -PassThru -RedirectStandardError "$dir\comic\_err.txt"
Remove-Item -LiteralPath "$dir\comic\_err.txt" -ErrorAction SilentlyContinue
if (Test-Path $out) { "ok $out" } else { "failed (exit $($p.ExitCode))" }

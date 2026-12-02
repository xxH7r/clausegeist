param([string]$name = 'b')
$dir = 'G:\Kiroween2026\mockups'
$out = Join-Path $dir "directions\$name.png"
$url = "`"file:///G:/Kiroween2026/mockups/directions/$name.html`""
$a = @('--headless=new', "--user-data-dir=$dir\_chrome_profile", '--no-first-run', '--disable-extensions', '--hide-scrollbars',
  '--window-size=1440,900', '--force-device-scale-factor=1', '--virtual-time-budget=8000', "--screenshot=$out", $url)
$p = Start-Process -FilePath 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList $a -Wait -PassThru -RedirectStandardError "$dir\_err.txt"
if (Test-Path $out) { "ok $out" } else { "failed (exit $($p.ExitCode))" }

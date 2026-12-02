param([string]$f = '1', [string]$size = '1440,900', [string]$scale = '1', [string]$extra = '&static=1')
$dir = 'G:\Kiroween2026\mockups'
$out = Join-Path $dir "frame$f.png"
$url = "`"file:///G:/Kiroween2026/mockups/mock.html?f=$f$extra`""
$args2 = @('--headless=new', "--user-data-dir=$dir\_chrome_profile", '--no-first-run', '--disable-extensions', '--hide-scrollbars',
  "--window-size=$size", "--force-device-scale-factor=$scale", '--virtual-time-budget=8000', "--screenshot=$out", $url)
$p = Start-Process -FilePath 'C:\Program Files\Google\Chrome\Application\chrome.exe' -ArgumentList $args2 -Wait -PassThru -RedirectStandardError "$dir\_err.txt"
if (Test-Path $out) { "ok $out $((Get-Item $out).Length) bytes" } else { "failed $out (exit $($p.ExitCode))" }

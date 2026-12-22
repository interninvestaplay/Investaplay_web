#Requires -RunAsAdministrator
# Run while the Node server is listening on port 3000.
$ErrorActionPreference = 'Stop'
$address = Get-NetIPAddress -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4 |
    Where-Object AddressState -EQ Preferred | Select-Object -First 1
if (!$address) { throw 'Connect to Wi-Fi first.' }
$listener = Get-NetTCPConnection -LocalPort 3000 -State Listen |
    Where-Object { $_.LocalAddress -in @('0.0.0.0', '::', $address.IPAddress) } |
    Select-Object -First 1
if (!$listener) { throw 'Start npm run dev in frontend first.' }
$server = Get-Process -Id $listener.OwningProcess
if ($server.Name -ne 'node') { throw 'Port 3000 belongs to another application.' }
if (!(Test-NetConnection -ComputerName $address.IPAddress -Port 3000 -InformationLevel Quiet)) {
    throw 'Port 3000 is not reachable over IPv4. Start Next.js with npm run dev -- --hostname 0.0.0.0'
}
$rule = New-NetFirewallRule -DisplayName 'Website1 temporary Wi-Fi preview' `
    -PolicyStore ActiveStore -Direction Inbound -Action Allow -Program $server.Path `
    -InterfaceAlias 'Wi-Fi' -LocalAddress $address.IPAddress -RemoteAddress LocalSubnet4 `
    -Protocol TCP -LocalPort 3000
try {
    Write-Host "Open http://$($address.IPAddress):3000/ on the other device."
    Read-Host 'Press Enter to stop sharing'
} finally {
    Remove-NetFirewallRule -PolicyStore ActiveStore -Name $rule.Name
}

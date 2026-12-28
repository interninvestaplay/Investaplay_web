#Requires -RunAsAdministrator
param([Parameter(Mandatory)][System.Net.IPAddress]$phone)
$ErrorActionPreference = 'Stop'
$ip = Get-NetIPAddress -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4 |
    Where-Object AddressState -EQ Preferred | Select-Object -First 1 -ExpandProperty IPAddress
if (!$ip) { throw 'Connect to Wi-Fi first.' }
$listener = Get-NetTCPConnection -LocalPort 3000 -State Listen |
    Where-Object LocalAddress -In @('0.0.0.0','::',$ip) | Select-Object -First 1
if (!$listener -or (Get-Process -Id $listener.OwningProcess).Name -ne 'node') {
    throw 'Start the Node development server on port 3000 first.'
}
$rule = New-NetFirewallRule -DisplayName 'Website1 phone preview 3000' -PolicyStore ActiveStore -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000 -LocalAddress $ip -RemoteAddress $phone -InterfaceAlias 'Wi-Fi'
try {
    Write-Host "Open http://${ip}:3000/ on $phone. Press Ctrl+C to stop. Expires in 20 minutes."
    $end = (Get-Date).AddMinutes(20)
    while ((Get-Date) -lt $end -and (Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue)) {
        Start-Sleep -Seconds 2
    }
} finally {
    Remove-NetFirewallRule -PolicyStore ActiveStore -Name $rule.Name
}

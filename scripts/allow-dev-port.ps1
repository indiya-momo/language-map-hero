# 관리자 PowerShell에서 실행:  .\scripts\allow-dev-port.ps1
$ruleName = "React Dev 3001"
$existing = netsh advfirewall firewall show rule name="$ruleName" 2>$null
if ($LASTEXITCODE -eq 0) {
  Write-Host "방화벽 규칙 '$ruleName' 이(가) 이미 있습니다."
  exit 0
}
netsh advfirewall firewall add rule name="$ruleName" dir=in action=allow protocol=TCP localport=3001
if ($LASTEXITCODE -eq 0) {
  Write-Host "포트 3001 인바운드를 허용했습니다. npm start 후 폰에서 접속해 보세요."
} else {
  Write-Host "실패: PowerShell을 '관리자 권한으로 실행'한 뒤 다시 시도하세요."
  exit 1
}

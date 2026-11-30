$raiz=Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile=Join-Path $raiz ".servidor.pid"
if(-not(Test-Path $pidFile)){Write-Host "Nenhum servidor registrado.";exit 0}
$id=Get-Content $pidFile -Raw
if($id -match '^\d+$'){$p=Get-Process -Id ([int]$id) -ErrorAction SilentlyContinue;if($p){Stop-Process -Id ([int]$id) -Force;Write-Host "Servidor encerrado."}else{Write-Host "O servidor ja estava parado."}}
Remove-Item $pidFile -Force -ErrorAction SilentlyContinue

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $raiz ".servidor.pid"

if (-not (Test-Path $pidFile)) {
  Write-Host "Nenhum servidor registrado."
  exit 0
}

$pidServidor = Get-Content $pidFile -Raw
if ($pidServidor -notmatch '^\d+$') {
  Remove-Item $pidFile -Force
  Write-Host "Arquivo de PID inválido removido."
  exit 0
}

$processo = Get-Process -Id ([int]$pidServidor) -ErrorAction SilentlyContinue
if ($processo) {
  Stop-Process -Id ([int]$pidServidor) -Force
  Write-Host "Servidor encerrado."
} else {
  Write-Host "O servidor já não estava ativo."
}

Remove-Item $pidFile -Force

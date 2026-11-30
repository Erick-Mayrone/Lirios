param(
  [int]$Porta = 8000
)

$erro = $null
$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) { $python = Get-Command python3 -ErrorAction SilentlyContinue }

if (-not $python) {
  Write-Error "Python 3 não foi encontrado no PATH. Instale o Python ou use: py -m http.server $Porta"
  exit 1
}

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $raiz ".servidor.pid"

if (Test-Path $pidFile) {
  $pidAntigo = Get-Content $pidFile -Raw
  if ($pidAntigo -match '^\d+$') {
    $processo = Get-Process -Id ([int]$pidAntigo) -ErrorAction SilentlyContinue
    if ($processo) {
      Write-Host "Já existe um servidor rodando (PID $pidAntigo)."
      Write-Host "Acesse: http://127.0.0.1:$Porta/"
      exit 0
    }
  }
}

$argumentos = @("-m", "http.server", "$Porta", "--bind", "127.0.0.1", "--directory", "`"$raiz`"")
$servidor = Start-Process -FilePath $python.Source -ArgumentList $argumentos -PassThru -WindowStyle Hidden
$servidor.Id | Set-Content $pidFile -NoNewline

Start-Sleep -Milliseconds 900
$url = "http://127.0.0.1:$Porta/"
Start-Process $url

Write-Host "LÍRIOS rodando em: $url"
Write-Host "Para encerrar: .\parar.ps1"

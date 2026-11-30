param([int]$Porta=8000)
$python=Get-Command python -ErrorAction SilentlyContinue
if(-not $python){$python=Get-Command py -ErrorAction SilentlyContinue}
if(-not $python){Write-Error "Python 3 nao foi encontrado. Instale o Python ou use: py -m http.server $Porta";exit 1}
$raiz=Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile=Join-Path $raiz ".servidor.pid"
if(Test-Path $pidFile){$old=Get-Content $pidFile -Raw;if($old -match '^\d+$' -and (Get-Process -Id ([int]$old) -ErrorAction SilentlyContinue)){Start-Process "http://127.0.0.1:$Porta/";Write-Host "Servidor ja ativo: http://127.0.0.1:$Porta/";exit 0}}
if($python.Name -eq 'py'){$argsList=@('-3','-m','http.server',"$Porta",'--bind','127.0.0.1','--directory',"`"$raiz`"")}else{$argsList=@('-m','http.server',"$Porta",'--bind','127.0.0.1','--directory',"`"$raiz`"")}
$p=Start-Process -FilePath $python.Source -ArgumentList $argsList -PassThru -WindowStyle Hidden
$p.Id|Set-Content $pidFile -NoNewline
Start-Sleep -Milliseconds 800
Start-Process "http://127.0.0.1:$Porta/"
Write-Host "LIRIOS rodando: http://127.0.0.1:$Porta/"
Write-Host "Para encerrar: .\parar.ps1"

param([string]$Branch="main",[string]$RepoUrl="https://github.com/Erick-Mayrone/Lirios.git",[string]$Mensagem="Atualiza galeria LIRIOS com seis fotografias e visualizacao ampliada")
$ErrorActionPreference="Stop"
if(-not(Get-Command git -ErrorAction SilentlyContinue)){throw "Git nao encontrado. Instale com: winget install --id Git.Git -e"}
$root=Split-Path -Parent $MyInvocation.MyCommand.Path;Set-Location $root
if(-not(Test-Path ".git")){git init -b $Branch}
$branchNow=git branch --show-current;if($branchNow -ne $Branch){git branch -M $Branch}
$remote=git remote get-url origin 2>$null;if($LASTEXITCODE -ne 0){git remote add origin $RepoUrl}elseif($remote.Trim() -ne $RepoUrl){git remote set-url origin $RepoUrl}
$name=git config user.name;$email=git config user.email;if([string]::IsNullOrWhiteSpace($name) -or [string]::IsNullOrWhiteSpace($email)){throw "Configure Git: git config --global user.name 'Seu Nome' ; git config --global user.email 'seu@email.com'"}
git add -A
git diff --cached --quiet;if($LASTEXITCODE -ne 0){git commit -m $Mensagem}
git push -u origin $Branch
if($LASTEXITCODE -ne 0){throw "O GitHub recusou o push. Nao use --force sem verificar o historico remoto."}
Write-Host "Arquivos enviados para $RepoUrl na branch $Branch."

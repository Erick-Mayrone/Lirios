param(
  [string]$Branch = "main",
  [string]$RepoUrl = "https://github.com/flowai20020-max/L-rios.git",
  [string]$Mensagem = "Nova geracao LIRIOS - experiencia editorial completa",
  [switch]$PermitirHistoricoDistinto
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Git nao encontrado. Instale com: winget install --id Git.Git -e"
}

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $raiz

Write-Host "Pasta: $raiz"

# Repositorio novo ou ja existente?
git rev-parse --is-inside-work-tree 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Iniciando repositorio Git..."
  git init -b $Branch
} else {
  Write-Host "Repositorio Git detectado."
}

$atual = git rev-parse --abbrev-ref HEAD
if ($atual -ne $Branch) {
  Write-Host "Renomeando branch '$atual' para '$Branch'..."
  git branch -M $Branch
}

$remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($remote)) {
  Write-Host "Adicionando remote origin..."
  git remote add origin $RepoUrl
} elseif ($remote.Trim() -ne $RepoUrl) {
  Write-Host "Atualizando remote origin..."
  git remote set-url origin $RepoUrl
}

$name = git config user.name
$email = git config user.email
if ([string]::IsNullOrWhiteSpace($name) -or [string]::IsNullOrWhiteSpace($email)) {
  throw "Configure seu Git antes: git config --global user.name 'Seu Nome' ; git config --global user.email 'seu@email.com'"
}

Write-Host "Adicionando arquivos..."
git add -A

git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  Write-Host "Criando commit..."
  git commit -m $Mensagem
} else {
  Write-Host "Nenhuma alteracao para commitar."
}

Write-Host "Enviando para origin/$Branch..."
git push -u origin $Branch
if ($LASTEXITCODE -eq 0) {
  Write-Host "Publicacao concluida."
  exit 0
}

if ($PermitirHistoricoDistinto) {
  Write-Host "Tentando reconciliar historicos distintos..."
  git pull origin $Branch --allow-unrelated-histories --no-edit
  if ($LASTEXITCODE -ne 0) {
    throw "Nao foi possivel mesclar historicos. Resolva os conflitos manualmente."
  }
  git push -u origin $Branch
  if ($LASTEXITCODE -ne 0) {
    throw "Falha ao enviar apos a mesclagem."
  }
  Write-Host "Publicacao concluida apos mesclagem."
  exit 0
}

throw @"
O push foi recusado. Isso geralmente acontece quando o repositorio remoto ja tem commits que o local nao tem.

Opcoes seguras:
1) Publicar em outro branch:
   .\publicar.ps1 -Branch "nova-geracao"

2) Mesclar o historico remoto e enviar para main:
   .\publicar.ps1 -PermitirHistoricoDistinto

Nao use --force sem ter certeza.
"@

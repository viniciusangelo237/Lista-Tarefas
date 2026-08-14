# ==============================================================================
# Script de Conexão e Publicação no GitHub - FlowTask
# Repositório: https://github.com/viniciusangelo237/Lista-Tarefas.git
# ==============================================================================

Write-Host "🚀 Iniciando processo de publicação no GitHub..." -ForegroundColor Cyan

# 1. Configurar branch principal para 'main'
git branch -M main

# 2. Configurar o repositório remoto (origin)
$remoteUrl = "https://github.com/viniciusangelo237/Lista-Tarefas.git"
$existingRemote = git remote get-url origin 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host "🔄 Atualizando URL remota existente para: $remoteUrl" -ForegroundColor Yellow
    git remote set-url origin $remoteUrl
} else {
    Write-Host "➕ Adicionando remote origin: $remoteUrl" -ForegroundColor Green
    git remote add origin $remoteUrl
}

# 3. Exibir status da conexão remota
Write-Host "`n📡 Configuração de Remotes:" -ForegroundColor Cyan
git remote -v

# 4. Enviar para o repositório remoto
Write-Host "`n⬆️ Enviando commits para a branch 'main' no GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n🎉 Publicação concluída com sucesso no repositório!" -ForegroundColor Green
    Write-Host "🌐 Acesse: https://github.com/viniciusangelo237/Lista-Tarefas" -ForegroundColor Green
} else {
    Write-Host "`n⚠️ Ocorreu um erro no git push. Verifique se o repositório no GitHub está vazio ou se suas credenciais estão configuradas." -ForegroundColor Red
    Write-Host "💡 Dica: Se o repositório remoto já possuir arquivos (ex: criado com README inicial), você pode rodar: git pull origin main --rebase" -ForegroundColor Yellow
}

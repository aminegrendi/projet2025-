Write-Host "=== Réparation du projet Angular ===" -ForegroundColor Cyan

# 1. Nettoyage
Write-Host "1. Nettoyage des dossiers..." -ForegroundColor Yellow
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .angular -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm cache clean --force

# 2. Vérifier la structure
Write-Host "2. Vérification de la structure..." -ForegroundColor Yellow
if (-Not (Test-Path "angular.json")) {
    Write-Host "   - angular.json manquant, création..." -ForegroundColor Red
    npx @angular/cli@21.0.3 init --skip-install --skip-git --defaults
    Write-Host "   ✓ Structure Angular créée" -ForegroundColor Green
} else {
    Write-Host "   ✓ angular.json existe" -ForegroundColor Green
}

if (-Not (Test-Path "tsconfig.json")) {
    Write-Host "   - tsconfig.json manquant" -ForegroundColor Red
    npx tsc --init
}

# 3. Installation
Write-Host "3. Installation des dépendances..." -ForegroundColor Yellow
npm install --force

# 4. Vérification
Write-Host "4. Vérification..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "   ✓ node_modules installé" -ForegroundColor Green
} else {
    Write-Host "   ✗ node_modules non installé" -ForegroundColor Red
}

Write-Host "=== Terminé ===" -ForegroundColor Cyan
Write-Host "Exécutez: npx ng serve --force" -ForegroundColor Green
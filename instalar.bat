@echo off
echo Instalando dependencias...
cd backend
pip install -r requirements.txt
cd ../frontend
npm install
echo Listo! Ejecuta iniciar.bat
pause

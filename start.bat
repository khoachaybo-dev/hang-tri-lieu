@echo off
cd /d "%~dp0"
echo Starting Hang Tri Lieu at http://127.0.0.1:8789 ...
start "" http://127.0.0.1:8789
python server.py
pause

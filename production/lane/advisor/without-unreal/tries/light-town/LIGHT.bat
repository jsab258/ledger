@echo off
rem One command: works out the light of the whole quarter for every hour, shows it in Chrome and times it on this card.
cd /d "%~dp0"
node light.mjs %*
pause

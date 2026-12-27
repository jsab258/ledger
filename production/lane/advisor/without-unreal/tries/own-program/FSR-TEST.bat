@echo off
rem One command: what does AMD's enlarger FSR 4.1.2 cost on this card, and what does it make of our own pictures?
rem Needs: Node (the game has it) and the Microsoft compiler that is already on this PC. Takes about ten minutes.
rem Everything it fetches and makes stays in the folder "work" beside this file. Nothing is installed.
cd /d "%~dp0"
node fsr-test.mjs %*
pause

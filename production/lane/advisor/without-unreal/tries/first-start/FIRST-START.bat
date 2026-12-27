@echo off
rem One command: why the first start takes so long, and whether two start switches cure it. Give the address of the running game page, or nothing for a test page.
cd /d "%~dp0"
node first-start.mjs %*
pause

@echo off
chcp 65001 >nul 2>&1
title OPİFEX SHAMIR SPLIT
node "%~dp0opifex_shamir.js" %*
pause

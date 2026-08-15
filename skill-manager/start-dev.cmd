@echo off
cd /d "%~dp0"
title Skill Manager

call npm run dev

if errorlevel 1 (
  echo.
  echo Skill Manager failed to start.
  echo Run "npm run install:all" once if dependencies are missing.
  pause
)

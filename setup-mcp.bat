@echo off
setlocal enabledelayedexpansion

echo.
echo  ============================================
echo   PCSX2-MCP Setup
echo   Configure AI debugger for PCSX2
echo  ============================================
echo.

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERROR] Node.js is not installed!
    echo  Please install Node.js ^>= 18 from https://nodejs.org/
    exit /b 1
)

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
set "MCP_SERVER=%SCRIPT_DIR%\pcsx2-mcp-server\dist\index.js"

if not exist "%MCP_SERVER%" (
    echo  [ERROR] MCP server not found at: %MCP_SERVER%
    exit /b 1
)

set "CONFIG_DIR=%USERPROFILE%\.gemini\config"
set "CONFIG_FILE=%CONFIG_DIR%\mcp_config.json"
if not exist "%CONFIG_DIR%" mkdir "%CONFIG_DIR%"

node -e "const fs=require('fs'),p=process.argv[1],s=process.argv[2];let cfg={};try{const raw=fs.readFileSync(p,'utf8').trim();if(raw)cfg=JSON.parse(raw);}catch{}cfg.mcpServers=cfg.mcpServers||{};cfg.mcpServers.pcsx2={command:'node',args:[s]};fs.writeFileSync(p,JSON.stringify(cfg,null,2)+'\n','utf8');" "%CONFIG_FILE%" "%MCP_SERVER%"
if %errorlevel% neq 0 exit /b %errorlevel%

echo  [OK] Registered pcsx2 MCP server in:
echo       %CONFIG_FILE%
echo.
echo  Restart your AI assistant session to load the PCSX2 tools.
echo.

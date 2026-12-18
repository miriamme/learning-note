@echo off
pushd "%~dp0"
node build.mjs
set "RESULT=%ERRORLEVEL%"
popd
exit /b %RESULT%

@ECHO OFF
SETLOCAL

SET "NODE_EXE=C:\Program Files\nodejs\node.exe"
SET "NPM_CLI=C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js"

IF NOT EXIST "%NODE_EXE%" (
  ECHO Node executable not found at %NODE_EXE%
  EXIT /B 1
)

IF NOT EXIST "%NPM_CLI%" (
  ECHO npm CLI not found at %NPM_CLI%
  EXIT /B 1
)

"%NODE_EXE%" "%NPM_CLI%" %*

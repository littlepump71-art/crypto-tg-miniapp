@echo off
setlocal enabledelayedexpansion

echo Project Structure Verification
echo ==============================
echo.

echo Checking Root Configuration Files:
for %%F in (package.json tsconfig.json webpack.config.js .babelrc.js .eslintrc.json .prettierrc.json jest.config.js README.md) do (
  if exist "%%F" (
    echo [OK] %%F
  ) else (
    echo [MISSING] %%F
  )
)

echo.
echo Checking Directories:
for %%D in (src public config dist) do (
  if exist "%%D\" (
    echo [OK] %%D\
  ) else (
    echo [MISSING] %%D\
  )
)

echo.
echo Checking src Subdirectories:
for %%D in (src\client src\server src\components src\pages src\services src\utilities src\styles src\types) do (
  if exist "%%D\" (
    echo [OK] %%D\
  ) else (
    echo [MISSING] %%D\
  )
)

echo.
echo Checking Key Source Files:
for %%F in (src\App.tsx src\client\index.tsx src\server\index.ts src\components\Header.tsx src\components\Footer.tsx src\components\Button.tsx src\pages\HomePage.tsx src\services\api.ts src\utilities\helpers.ts) do (
  if exist "%%F" (
    echo [OK] %%F
  ) else (
    echo [MISSING] %%F
  )
)

echo.
echo Checking Styles:
for %%F in (src\styles\global.css src\styles\app.css src\styles\components\header.css src\styles\components\footer.css src\styles\components\button.css src\styles\pages\home.css) do (
  if exist "%%F" (
    echo [OK] %%F
  ) else (
    echo [MISSING] %%F
  )
)

echo.
echo Checking Public Assets:
for %%F in (public\index.html) do (
  if exist "%%F" (
    echo [OK] %%F
  ) else (
    echo [MISSING] %%F
  )
)

echo.
echo Checking Environment Files:
for %%F in (.env.local .env.example .gitignore .prettierignore) do (
  if exist "%%F" (
    echo [OK] %%F
  ) else (
    echo [MISSING] %%F
  )
)

echo.
echo ==============================
echo Verification Complete

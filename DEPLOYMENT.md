# Deployment Guide for Bodymovin Importer CEP Extension

## Distribution Options

### Option 1: Direct Installation (Development/Testing)

1. **Copy to CEP Extensions Folder:**
   ```
   Windows: C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\
   macOS: /Library/Application Support/Adobe/CEP/extensions/
   ```

2. **Enable Debug Mode:**
   - Windows Registry: `HKEY_CURRENT_USER\Software\Adobe\CSXS.11` → `PlayerDebugMode = 1`
   - macOS Terminal: `defaults write com.adobe.CSXS.11 PlayerDebugMode 1`

### Option 2: ZXP Package Distribution (Recommended)

1. **Install ZXP Sign Tool:**
   - Download from Adobe Developer Console
   - Or use third-party tools like `zxp-provider`

2. **Create Certificate (first time only):**
   ```bash
   ZXPSignCmd -selfSignedCert US NY MyCompany MyName password certificate.p12
   ```

3. **Package Extension:**
   ```bash
   ZXPSignCmd -sign JSON-IMPORTER bodymovin-importer.zxp certificate.p12 password -tsa http://timestamp.digicert.com
   ```

4. **Distribute ZXP file** to users who can install via:
   - ZXP Installer (aescripts.com)
   - Adobe Extension Manager (deprecated)
   - Manual extraction to extensions folder

### Option 3: Adobe Exchange Distribution

1. **Prepare for Adobe Exchange:**
   - Create developer account at developer.adobe.com
   - Package as ZXP with signed certificate
   - Submit for review following Adobe guidelines
   - Include proper documentation and screenshots

2. **Requirements:**
   - Signed ZXP package
   - Extension icon (23x23, 46x46 PNG)
   - Screenshots and description
   - Privacy policy and terms of service

## Installation Commands for Users

### Windows PowerShell:
```powershell
# Enable CEP debugging
New-ItemProperty -Path "HKCU:\Software\Adobe\CSXS.11" -Name "PlayerDebugMode" -Value 1 -PropertyType DWORD -Force

# Copy extension (adjust paths as needed)
Copy-Item -Path ".\JSON-IMPORTER" -Destination "${env:ProgramFiles(x86)}\Common Files\Adobe\CEP\extensions\" -Recurse
```

### macOS Terminal:
```bash
# Enable CEP debugging
defaults write com.adobe.CSXS.11 PlayerDebugMode 1

# Copy extension
sudo cp -R ./JSON-IMPORTER "/Library/Application Support/Adobe/CEP/extensions/"
```

## Verification

After installation, users should:
1. Restart After Effects
2. Check `Window > Extensions > Bodymovin Importer`
3. Verify the panel loads without errors
4. Test importing a sample Lottie JSON file

## Troubleshooting

- **Extension not visible:** Check CEP extensions path and debug mode
- **Panel won't load:** Check manifest.xml syntax and file permissions
- **Import fails:** Verify JSX scripts have proper After Effects API calls
- **Console errors:** Enable CEP debugging and check browser dev tools at `localhost:8088`

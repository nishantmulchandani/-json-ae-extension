# Bodymovin Importer - Adobe After Effects Extension

A CEP (Common Extensibility Platform) extension for importing Lottie JSON animations into Adobe After Effects.

## Features

- Import Lottie/Bodymovin JSON files directly into After Effects
- User-friendly panel interface
- Compatible with After Effects 2018 and later

## Installation

### Method 1: Manual Installation

1. **Locate the CEP Extensions folder:**
   - **Windows:** `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\`
   - **macOS:** `/Library/Application Support/Adobe/CEP/extensions/`

2. **Copy the extension:**
   - Copy the entire `JSON-IMPORTER` folder to the extensions directory
   - The final path should be: `[extensions folder]/JSON-IMPORTER/`

3. **Enable unsigned extensions (if needed):**
   - Open the Registry Editor (Windows) or Terminal (macOS)
   - **Windows:** Navigate to `HKEY_CURRENT_USER\Software\Adobe\CSXS.11` and set `PlayerDebugMode` to `1`
   - **macOS:** Run `defaults write com.adobe.CSXS.11 PlayerDebugMode 1`

4. **Restart After Effects**

### Method 2: ZXP Installation (Recommended)

1. Install the ZXP Installer from [aescripts.com](https://aescripts.com/learn/zxp-installer/)
2. Create a ZXP package (see Development section)
3. Use ZXP Installer to install the `.zxp` file

## Usage

1. Open After Effects
2. Go to `Window > Extensions > Bodymovin Importer`
3. Click "Select JSON File" to choose your Lottie animation file
4. Click "Import to After Effects" to add it to your composition

## Development

### Prerequisites

- Adobe After Effects 2018 or later
- CEP debugging enabled (see installation instructions)

### Project Structure

```
JSON-IMPORTER/
├── CSXS/
│   └── manifest.xml          # Extension manifest
├── client/
│   ├── css/                  # Stylesheets
│   ├── js/                   # JavaScript files
│   ├── lib/                  # CEP libraries
│   └── index.html           # Main panel HTML
└── jsx/
    ├── importers/           # Import logic
    ├── hostscript.jsx       # After Effects scripting
    └── initializer.jsx      # Extension initialization
```

### Creating a ZXP Package

1. Install the ZXP Sign Tool
2. Run the following command:
   ```bash
   ZXPSignCmd -sign "JSON-IMPORTER" "bodymovin-importer.zxp" -p12 "certificate.p12" -tsa "http://timestamp.digicert.com"
   ```

## Troubleshooting

### Extension doesn't appear in After Effects

1. Verify the extension is in the correct CEP extensions folder
2. Check that `PlayerDebugMode` is enabled
3. Restart After Effects completely
4. Check the CEP logs for errors

### Import fails

1. Ensure the JSON file is a valid Lottie/Bodymovin export
2. Check the After Effects console for error messages
3. Verify file permissions

## Support

For issues and feature requests, please check the project repository or contact the development team.

## License

This extension is provided as-is for educational and development purposes.

/**
 * Bodymovin Importer - Simple UI for importing Lottie JSON to After Effects
 * Uses the bridge function from main.50407a1f.js to handle the actual import
 */

(function() {
    'use strict';
    
    let csInterface;
    let selectedFile = null;
    let lottieData = null;
    
    // DOM elements
    let selectFileBtn, importBtn, fileInfo, status;
    
    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        initializeUI();
        initializeCSInterface();
        waitForBridge();
    });
    
    function initializeUI() {
        selectFileBtn = document.getElementById('selectFileBtn');
        importBtn = document.getElementById('importBtn');
        fileInfo = document.getElementById('fileInfo');
        status = document.getElementById('status');
        
        selectFileBtn.addEventListener('click', selectJSONFile);
        importBtn.addEventListener('click', importToAfterEffects);
        
        updateStatus('Ready to import Lottie JSON files', 'info');
    }
    
    function initializeCSInterface() {
        if (typeof CSInterface !== 'undefined') {
            csInterface = new CSInterface();
            updateStatus('CEP interface ready', 'success');
        } else {
            updateStatus('CEP interface not available', 'error');
        }
    }
    
    function waitForBridge() {
        // Wait for both the bridge function and Redux store to be available
        let bridgeReady = false;
        let reduxReady = false;

        function checkReady() {
            if (bridgeReady && reduxReady) {
                updateStatus('Bodymovin importer ready', 'success');
            }
        }

        // Check for bridge function
        let attempts = 0;
        const maxAttempts = 50; // 5 seconds max

        function checkBridge() {
            attempts++;

            if (window.BodymovinImporter && typeof window.BodymovinImporter.convert === 'function') {
                bridgeReady = true;
                updateStatus('Bridge function ready...', 'info');
                checkReady();
                return;
            }

            if (attempts >= maxAttempts) {
                updateStatus('❌ Bodymovin bridge not available. Check console for errors.', 'error');
                console.error('BodymovinImporter.convert function not found after', maxAttempts, 'attempts');
                return;
            }

            setTimeout(checkBridge, 100);
        }

        // Listen for Redux ready event
        window.addEventListener('redux-ready', function() {
            reduxReady = true;
            updateStatus('Redux store ready...', 'info');
            checkReady();
        });

        checkBridge();
    }
    
    function selectJSONFile() {
        if (!csInterface) {
            updateStatus('CEP interface not available', 'error');
            return;
        }
        
        updateStatus('Opening file dialog...', 'info');
        
        // Use CEP file dialog
        try {
            const result = window.cep.fs.showOpenDialogEx(false, false, 'Select Lottie JSON file', '', ['json']);
            
            if (result && result.data && result.data.length > 0) {
                const filePath = result.data[0];
                loadJSONFile(filePath);
            } else {
                updateStatus('No file selected', 'info');
            }
        } catch (error) {
            console.error('File dialog error:', error);
            updateStatus('Error opening file dialog: ' + error.message, 'error');
        }
    }
    
    function loadJSONFile(filePath) {
        updateStatus('Loading JSON file...', 'info');
        
        try {
            const readResult = window.cep.fs.readFile(filePath);
            
            if (readResult.err === 0) {
                try {
                    lottieData = JSON.parse(readResult.data);
                    selectedFile = filePath;
                    
                    // Validate basic Lottie structure
                    if (validateLottieData(lottieData)) {
                        const fileName = filePath.split(/[\\\/]/).pop();
                        fileInfo.innerHTML = `<strong>Selected:</strong> ${fileName}<br>
                                            <strong>Name:</strong> ${lottieData.nm || 'Untitled'}<br>
                                            <strong>Size:</strong> ${lottieData.w}x${lottieData.h}<br>
                                            <strong>Duration:</strong> ${Math.round((lottieData.op - lottieData.ip) / lottieData.fr * 100) / 100}s`;
                        
                        importBtn.disabled = false;
                        updateStatus('JSON file loaded successfully', 'success');
                    } else {
                        updateStatus('Invalid Lottie JSON format', 'error');
                        resetSelection();
                    }
                } catch (parseError) {
                    console.error('JSON parse error:', parseError);
                    updateStatus('Invalid JSON file: ' + parseError.message, 'error');
                    resetSelection();
                }
            } else {
                updateStatus('Error reading file: ' + readResult.err, 'error');
                resetSelection();
            }
        } catch (error) {
            console.error('File read error:', error);
            updateStatus('Error reading file: ' + error.message, 'error');
            resetSelection();
        }
    }
    
    function validateLottieData(data) {
        // Basic validation for Lottie JSON structure
        return data && 
               typeof data.v === 'string' &&  // version
               typeof data.fr === 'number' &&  // frame rate
               typeof data.ip === 'number' &&  // in point
               typeof data.op === 'number' &&  // out point
               typeof data.w === 'number' &&   // width
               typeof data.h === 'number' &&   // height
               Array.isArray(data.layers);     // layers array
    }
    
    function importToAfterEffects() {
        if (!lottieData || !window.BodymovinImporter) {
            updateStatus('No data to import or bridge not available', 'error');
            return;
        }
        
        updateStatus('Importing to After Effects...', 'info');
        importBtn.disabled = true;
        
        try {
            // Call the bridge function from main.50407a1f.js
            window.BodymovinImporter.convert(
                lottieData,
                onImportUpdate,
                onImportComplete,
                onImportError
            );
        } catch (error) {
            console.error('Import error:', error);
            updateStatus('Import failed: ' + error.message, 'error');
            importBtn.disabled = false;
        }
    }
    
    function onImportUpdate(progress) {
        // Update progress if needed
        console.log('Import progress:', progress);
    }
    
    function onImportComplete() {
        updateStatus('✅ Import completed successfully!', 'success');
        importBtn.disabled = false;
        
        // Optional: Reset for next import
        setTimeout(function() {
            if (confirm('Import completed! Would you like to import another file?')) {
                resetSelection();
            }
        }, 2000);
    }
    
    function onImportError(error) {
        console.error('Import failed:', error);
        updateStatus('❌ Import failed: ' + (error.message || error), 'error');
        importBtn.disabled = false;
    }
    
    function resetSelection() {
        selectedFile = null;
        lottieData = null;
        fileInfo.innerHTML = 'No file selected';
        importBtn.disabled = true;
    }
    
    function updateStatus(message, type) {
        status.innerHTML = message;
        status.className = 'status ' + (type || 'info');
        console.log('[Bodymovin Importer]', message);
    }
    
})();

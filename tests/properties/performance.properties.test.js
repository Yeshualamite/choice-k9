const fc = require('fast-check');
const fs = require('fs');
const path = require('path');

/**
 * Feature: dog-training-website, Property 12: CSS and JS files are minified
 * Validates: Requirements 8.2
 */
describe('Property 12: CSS and JS files are minified', () => {
  // Generator for CSS and JS files
  const cssJsFileGenerator = () => {
    const cssFiles = [
      'css/main.css',
      'css/responsive.css',
      'css/components.css'
    ];
    
    const jsFiles = [
      'js/navigation.js',
      'js/form-validation.js'
    ];
    
    return fc.constantFrom(...cssFiles, ...jsFiles);
  };
  
  test('For any CSS or JavaScript file, the file is minified', () => {
    fc.assert(
      fc.property(cssJsFileGenerator(), (filePath) => {
        // Check if minified version exists
        const ext = path.extname(filePath);
        const baseName = path.basename(filePath, ext);
        const dirName = path.dirname(filePath);
        
        // Expected minified filename pattern: filename.min.ext or filename.v1.min.ext
        const minifiedPath = path.join(__dirname, '../../', dirName, `${baseName}.min${ext}`);
        const versionedMinifiedPattern = new RegExp(`${baseName}\\.v\\d+\\.min${ext}`);
        
        // Check if minified file exists
        const minifiedExists = fs.existsSync(minifiedPath);
        
        // Or check if versioned minified file exists
        let versionedMinifiedExists = false;
        if (!minifiedExists) {
          const dir = path.join(__dirname, '../../', dirName);
          if (fs.existsSync(dir)) {
            const files = fs.readdirSync(dir);
            versionedMinifiedExists = files.some(file => versionedMinifiedPattern.test(file));
          }
        }
        
        // At least one minified version should exist
        expect(minifiedExists || versionedMinifiedExists).toBeTruthy();
        
        // If minified file exists, verify it's actually minified
        if (minifiedExists) {
          const minifiedContent = fs.readFileSync(minifiedPath, 'utf8');
          
          // Minified files should have characteristics:
          // 1. No multi-line comments (/* ... */)
          // 2. Minimal whitespace
          // 3. No single-line comments (//)
          
          // Check for absence of multi-line comments (allowing for license comments at the start)
          const commentMatches = minifiedContent.match(/\/\*[\s\S]*?\*\//g) || [];
          // Allow up to 1 comment (for license/attribution)
          expect(commentMatches.length).toBeLessThanOrEqual(1);
          
          // Check for minimal newlines (minified files typically have very few)
          const lines = minifiedContent.split('\n');
          const originalPath = path.join(__dirname, '../../', filePath);
          
          if (fs.existsSync(originalPath)) {
            const originalContent = fs.readFileSync(originalPath, 'utf8');
            const originalLines = originalContent.split('\n');
            
            // Minified file should have significantly fewer lines than original
            // (at least 50% reduction for meaningful minification)
            expect(lines.length).toBeLessThan(originalLines.length * 0.5);
          }
          
          // Check for absence of single-line comments in JS files
          if (ext === '.js') {
            // Count single-line comments (excluding URLs)
            const singleLineComments = minifiedContent.match(/(?<!:)\/\/.*/g) || [];
            expect(singleLineComments.length).toBe(0);
          }
        }
      }),
      { numRuns: 100 }
    );
  });
});

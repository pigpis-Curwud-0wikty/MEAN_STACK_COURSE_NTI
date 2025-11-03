const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Create unique filename with timestamp
        const timestamp = Date.now();
        const extension = path.extname(file.originalname);
        const nameWithoutExt = path.basename(file.originalname, extension);
        cb(null, `${timestamp}-${nameWithoutExt}${extension}`);
    }
});

// File filter to only allow PDF and DOCX files
const fileFilter = (req, file, cb) => {
    const allowedTypes = ['.pdf', '.docx'];
    const fileExtension = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(fileExtension)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid file type. Only PDF and DOCX files are allowed. Received: ${fileExtension}`), false);
    }
};

// Configure multer with file size limit and file count limit
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB per file
        files: 5 // Maximum 5 files per upload
    }
});

// Middleware
app.use(express.json());

// Helper function to get file size in KB
const getFileSizeInKB = (filePath) => {
    const stats = fs.statSync(filePath);
    return Math.round(stats.size / 1024);
};

// POST /upload - Multi-file document upload endpoint
app.post('/upload', (req, res) => {
    const uploadMiddleware = upload.array('documents', 5);
    
    uploadMiddleware(req, res, (err) => {
        // Handle multer errors
        if (err instanceof multer.MulterError) {
            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({
                    error: 'File too large. Maximum file size is 5MB per file.'
                });
            }
            if (err.code === 'LIMIT_FILE_COUNT') {
                return res.status(400).json({
                    error: 'Too many files. Maximum 5 files allowed per upload.'
                });
            }
            if (err.code === 'LIMIT_UNEXPECTED_FILE') {
                return res.status(400).json({
                    error: 'Unexpected field name. Use "documents" as the field name.'
                });
            }
            return res.status(400).json({
                error: `Upload error: ${err.message}`
            });
        }
        
        // Handle custom file filter errors
        if (err) {
            return res.status(400).json({
                error: err.message
            });
        }
        
        // Check if files were uploaded
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                error: 'No files uploaded. Please select at least one file.'
            });
        }
        
        // Process uploaded files and create response
        const uploadedFiles = req.files.map(file => {
            const filePath = path.join(__dirname, file.path);
            const fileSizeKB = getFileSizeInKB(filePath);
            const fileExtension = path.extname(file.originalname).toLowerCase();
            
            return {
                savedName: file.filename,
                originalName: file.originalname,
                sizeKB: fileSizeKB,
                type: fileExtension
            };
        });
        
        // Success response
        res.status(200).json({
            success: true,
            message: `Successfully uploaded ${req.files.length} file(s)`,
            files: uploadedFiles
        });
    });
});

// GET /files - File listing endpoint with optional type filtering
app.get('/files', (req, res) => {
    try {
        // Check if uploads directory exists
        if (!fs.existsSync(uploadsDir)) {
            return res.status(500).json({
                error: 'Uploads directory not found'
            });
        }
        
        // Read all files from uploads directory
        const files = fs.readdirSync(uploadsDir);
        
        // Get optional type filter from query parameters
        const typeFilter = req.query.type;
        
        // Validate type filter if provided
        if (typeFilter && !['pdf', 'docx'].includes(typeFilter.toLowerCase())) {
            return res.status(400).json({
                error: 'Invalid type filter. Use "pdf" or "docx"'
            });
        }
        
        // Filter files based on type if specified
        let filteredFiles = files;
        if (typeFilter) {
            const targetExtension = `.${typeFilter.toLowerCase()}`;
            filteredFiles = files.filter(file => {
                const fileExtension = path.extname(file).toLowerCase();
                return fileExtension === targetExtension;
            });
        }
        
        // Return the list of files
        res.status(200).json({
            success: true,
            count: filteredFiles.length,
            files: filteredFiles
        });
        
    } catch (error) {
        res.status(500).json({
            error: 'Failed to read files from uploads directory',
            details: error.message
        });
    }
});

// Root endpoint with API documentation
app.get('/', (req, res) => {
    res.json({
        message: 'Multi-File Document Upload API',
        version: '1.0.0',
        endpoints: {
            'POST /upload': {
                description: 'Upload multiple document files (PDF, DOCX)',
                limits: {
                    maxFiles: 5,
                    maxFileSize: '5MB per file',
                    allowedTypes: ['pdf', 'docx']
                },
                fieldName: 'documents'
            },
            'GET /files': {
                description: 'List all uploaded files',
                queryParams: {
                    type: 'Filter by file type (pdf or docx)'
                }
            }
        },
        examples: {
            uploadUrl: 'POST http://localhost:3000/upload',
            listAllFiles: 'GET http://localhost:3000/files',
            listPdfFiles: 'GET http://localhost:3000/files?type=pdf',
            listDocxFiles: 'GET http://localhost:3000/files?type=docx'
        }
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    res.status(500).json({
        error: 'Internal server error',
        details: error.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        availableEndpoints: ['GET /', 'POST /upload', 'GET /files']
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Multi-File Document Upload API is running on http://localhost:${PORT}`);
    console.log(`📁 Upload directory: ${uploadsDir}`);
    console.log(`📝 API Documentation: http://localhost:${PORT}`);
    console.log(`📤 Upload endpoint: POST http://localhost:${PORT}/upload`);
    console.log(`📋 Files listing: GET http://localhost:${PORT}/files`);
    console.log(`🔍 Filter by type: GET http://localhost:${PORT}/files?type=pdf`);
});

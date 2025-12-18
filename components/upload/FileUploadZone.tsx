"use client"

import { useCallback, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, File, X, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatFileSize } from "@/lib/utils"

interface FileUploadZoneProps {
  file: File | null
  onFileSelect: (file: File | null) => void
  accept?: string
  maxSize?: number
}

export function FileUploadZone({
  file,
  onFileSelect,
  accept = ".pdf,.docx,.doc,.txt",
  maxSize = 5 * 1024 * 1024, // 5MB
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validateFile = useCallback(
    (selectedFile: File): string | null => {
      if (selectedFile.size > maxSize) {
        return `File size must be less than ${formatFileSize(maxSize)}`
      }

      const extension = selectedFile.name.split(".").pop()?.toLowerCase()
      const allowedExtensions = ["pdf", "docx", "doc", "txt"]
      if (!extension || !allowedExtensions.includes(extension)) {
        return "Please upload a PDF, DOCX, or TXT file"
      }

      return null
    },
    [maxSize]
  )

  const handleFileSelect = useCallback(
    (selectedFile: File) => {
      const validationError = validateFile(selectedFile)
      if (validationError) {
        setError(validationError)
        return
      }

      setError(null)
      onFileSelect(selectedFile)
    },
    [validateFile, onFileSelect]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)

      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) {
        handleFileSelect(droppedFile)
      }
    },
    [handleFileSelect]
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0]
      if (selectedFile) {
        handleFileSelect(selectedFile)
      }
    },
    [handleFileSelect]
  )

  return (
    <div className="w-full">
      <motion.div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        animate={{
          scale: isDragging ? 1.02 : 1,
          borderColor: isDragging
            ? "hsl(var(--accent))"
            : error
            ? "hsl(var(--destructive))"
            : file
            ? "hsl(var(--success))"
            : "hsl(var(--border))",
        }}
        transition={{ duration: 0.2 }}
      >
        <Card
          className={`border-2 border-dashed p-12 text-center transition-colors ${
            isDragging ? "bg-accent/5" : ""
          }`}
        >
          <AnimatePresence mode="wait">
            {file ? (
              <motion.div
                key="file-selected"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
                <div>
                  <p className="font-semibold text-lg">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFileSelect(null)}
                  className="mt-4"
                >
                  <X className="w-4 h-4 mr-2" />
                  Remove File
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="upload-zone"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <Upload className="w-16 h-16 text-muted-foreground mx-auto" />
                <div>
                  <p className="text-lg font-semibold mb-2">
                    Drag and drop your resume here
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    or click to browse
                  </p>
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept={accept}
                    onChange={handleFileInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("file-upload")?.click()}
                  >
                    <File className="w-4 h-4 mr-2" />
                    Select File
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Supports PDF, DOCX, TXT (Max {formatFileSize(maxSize)})
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-destructive mt-2"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}


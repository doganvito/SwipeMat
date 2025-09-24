'use client';

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  Image as ImageIcon,
  File,
  X,
  CheckCircle,
  AlertCircle,
  Download
} from "lucide-react";

type DocumentCategory = 'immobilien' | 'fahrzeuge' | 'wertgegenstaende';

type DocumentType = {
  id: string;
  name: string;
  description: string;
  acceptedTypes: string[];
  required?: boolean;
  maxSize: number; // in MB
};

const documentTypes: Record<DocumentCategory, DocumentType[]> = {
  immobilien: [
    {
      id: 'mietvertrag',
      name: 'Mietvertrag',
      description: 'Aktueller Mietvertrag bei Mietobjekten',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      required: true,
      maxSize: 10
    },
    {
      id: 'grundriss',
      name: 'Grundriss',
      description: 'Grundriss oder Raumaufteilung',
      acceptedTypes: ['.pdf', '.jpg', '.png', '.dwg'],
      maxSize: 5
    },
    {
      id: 'energieausweis',
      name: 'Energieausweis',
      description: 'Energieausweis der Immobilie',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 5
    },
    {
      id: 'fotos',
      name: 'Zusätzliche Fotos',
      description: 'Weitere Bilder der Immobilie',
      acceptedTypes: ['.jpg', '.jpeg', '.png', '.webp'],
      maxSize: 2
    }
  ],
  fahrzeuge: [
    {
      id: 'fahrzeugschein',
      name: 'Fahrzeugschein',
      description: 'Zulassungsbescheinigung Teil I',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      required: true,
      maxSize: 5
    },
    {
      id: 'fahrzeugbrief',
      name: 'Fahrzeugbrief',
      description: 'Zulassungsbescheinigung Teil II',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 5
    },
    {
      id: 'tuv_bericht',
      name: 'TÜV-Bericht',
      description: 'Letzte Hauptuntersuchung',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 5
    },
    {
      id: 'wartung',
      name: 'Wartungsprotokoll',
      description: 'Serviceheft oder Wartungsbelege',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 10
    }
  ],
  wertgegenstaende: [
    {
      id: 'zertifikat',
      name: 'Echtheitszertifikat',
      description: 'Authentizitätsbescheinigung',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      required: true,
      maxSize: 5
    },
    {
      id: 'gutachten',
      name: 'Gutachten',
      description: 'Wertgutachten oder Expertise',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 10
    },
    {
      id: 'kaufbeleg',
      name: 'Kaufbeleg',
      description: 'Original-Rechnung oder Kaufnachweis',
      acceptedTypes: ['.pdf', '.jpg', '.png'],
      maxSize: 5
    }
  ]
};

interface UploadedDocument {
  id: string;
  type: string;
  name: string;
  size: number;
  url: string;
  status: 'uploading' | 'success' | 'error';
  verified?: boolean;
}

interface DocumentUploadProps {
  category: DocumentCategory;
  onDocumentsChange?: (documents: UploadedDocument[]) => void;
}

export function DocumentUpload({ category, onDocumentsChange }: DocumentUploadProps) {
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const availableTypes = documentTypes[category] || [];

  const handleFileSelect = (documentType: DocumentType, files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach(file => {
      // Validate file type
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!documentType.acceptedTypes.includes(fileExtension)) {
        alert(`Dateityp ${fileExtension} wird für ${documentType.name} nicht unterstützt.`);
        return;
      }

      // Validate file size
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > documentType.maxSize) {
        alert(`Datei zu groß. Maximum ${documentType.maxSize}MB für ${documentType.name}.`);
        return;
      }

      // Create document entry
      const newDocument: UploadedDocument = {
        id: Date.now().toString() + Math.random(),
        type: documentType.id,
        name: file.name,
        size: file.size,
        url: URL.createObjectURL(file), // In production: upload to cloud storage
        status: 'uploading'
      };

      setUploadedDocuments(prev => [...prev, newDocument]);

      // Simulate upload process
      setTimeout(() => {
        setUploadedDocuments(prev =>
          prev.map(doc =>
            doc.id === newDocument.id
              ? { ...doc, status: 'success' as const }
              : doc
          )
        );
      }, 2000);
    });
  };

  const removeDocument = (documentId: string) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getDocumentIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'webp'].includes(extension || '')) {
      return <ImageIcon className="w-5 h-5" />;
    }
    if (extension === 'pdf') {
      return <FileText className="w-5 h-5" />;
    }
    return <File className="w-5 h-5" />;
  };

  const getStatusIcon = (status: UploadedDocument['status'], verified?: boolean) => {
    if (status === 'uploading') {
      return <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
    }
    if (status === 'error') {
      return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
    if (verified) {
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
    return <CheckCircle className="w-4 h-4 text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Dokumente hochladen
        </h3>
        <p className="text-sm text-gray-600">
          Laden Sie relevante Dokumente hoch, um Vertrauen zu schaffen
        </p>
      </div>

      {/* Document Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableTypes.map((docType) => {
          const uploadedCount = uploadedDocuments.filter(doc => doc.type === docType.id).length;

          return (
            <Card key={docType.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">
                    {docType.name}
                    {docType.required && <span className="text-red-500 ml-1">*</span>}
                  </CardTitle>
                  {uploadedCount > 0 && (
                    <Badge variant="secondary">{uploadedCount}</Badge>
                  )}
                </div>
                <p className="text-xs text-gray-600">{docType.description}</p>
                <p className="text-xs text-gray-500">
                  Max. {docType.maxSize}MB • {docType.acceptedTypes.join(', ')}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => fileInputRefs.current[docType.id]?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Datei wählen
                </Button>

                <input
                  ref={el => {
                    fileInputRefs.current[docType.id] = el;
                  }}
                  type="file"
                  multiple
                  accept={docType.acceptedTypes.join(',')}
                  className="hidden"
                  onChange={(e) => handleFileSelect(docType, e.target.files)}
                />
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Uploaded Documents */}
      {uploadedDocuments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Hochgeladene Dokumente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedDocuments.map((doc) => {
                const docType = availableTypes.find(t => t.id === doc.type);

                return (
                  <div key={doc.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    {getDocumentIcon(doc.name)}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {doc.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <p className="text-xs text-gray-500">
                          {docType?.name} • {formatFileSize(doc.size)}
                        </p>
                        {doc.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verifiziert
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {getStatusIcon(doc.status, doc.verified)}

                      {doc.status === 'success' && (
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeDocument(doc.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Drag & Drop Zone */}
      <Card
        className={`border-2 border-dashed transition-colors ${
          dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);

          const files = e.dataTransfer.files;
          if (files.length > 0) {
            // For drag & drop, use the first available document type
            const firstType = availableTypes[0];
            if (firstType) {
              handleFileSelect(firstType, files);
            }
          }
        }}
      >
        <CardContent className="py-8 text-center">
          <Upload className="w-8 h-8 mx-auto mb-4 text-gray-400" />
          <p className="text-sm text-gray-600 mb-2">
            Dateien hierher ziehen oder oben auswählen
          </p>
          <p className="text-xs text-gray-500">
            Unterstützte Formate: PDF, JPG, PNG
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

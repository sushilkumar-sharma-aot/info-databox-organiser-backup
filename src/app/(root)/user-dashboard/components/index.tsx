
'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/navbar';
import Dashboard from './dashboard';
import { FileData, FileItem } from '@/types';
import TeamCollabModal from './TeamCollabModal'

// This would typically come from your data.json or API
const mockData: FileData = {
  "files": [
    {
      "id": "1",
      "name": "Documents",
      "type": "folder",
      "size": null,
      "dateModified": "2024-01-15",
      "dateCreated": "2024-01-10",
      "itemsCount": 45,
      "color": "#4F46E5",
      "isStarred": false,
      "isShared": true,
      "owner": "Scarlet Doe",
      "permissions": "edit"
    },
    {
      "id": "2",
      "name": "Project Proposal.pdf",
      "type": "pdf",
      "size": "2.5 MB",
      "dateModified": "2024-01-14",
      "dateCreated": "2024-01-12",
      "itemsCount": null,
      "color": "#DC2626",
      "isStarred": true,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "3",
      "name": "Team Photo.jpg",
      "type": "image",
      "size": "4.8 MB",
      "dateModified": "2024-01-13",
      "dateCreated": "2024-01-13",
      "itemsCount": null,
      "color": "#059669",
      "isStarred": false,
      "isShared": true,
      "owner": "Scarlet Doe",
      "permissions": "view",
      "thumbnail": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&h=150&fit=crop&crop=faces"
    },
    {
      "id": "4",
      "name": "Budget_2024.xlsx",
      "type": "excel",
      "size": "1.2 MB",
      "dateModified": "2024-01-12",
      "dateCreated": "2024-01-10",
      "itemsCount": null,
      "color": "#16A34A",
      "isStarred": true,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "5",
      "name": "Meeting Notes.docx",
      "type": "word",
      "size": "856 KB",
      "dateModified": "2024-01-11",
      "dateCreated": "2024-01-11",
      "itemsCount": null,
      "color": "#2563EB",
      "isStarred": false,
      "isShared": true,
      "owner": "Scarlet Doe",
      "permissions": "edit"
    },
    {
      "id": "6",
      "name": "README.txt",
      "type": "text",
      "size": "12 KB",
      "dateModified": "2024-01-10",
      "dateCreated": "2024-01-09",
      "itemsCount": null,
      "color": "#6B7280",
      "isStarred": false,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "7",
      "name": "Images",
      "type": "folder",
      "size": null,
      "dateModified": "2024-01-09",
      "dateCreated": "2024-01-05",
      "itemsCount": 23,
      "color": "#7C3AED",
      "isStarred": true,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "8",
      "name": "Vacation_Beach.png",
      "type": "image",
      "size": "3.2 MB",
      "dateModified": "2024-01-08",
      "dateCreated": "2024-01-08",
      "itemsCount": null,
      "color": "#059669",
      "isStarred": false,
      "isShared": true,
      "owner": "Scarlet Doe",
      "permissions": "view",
      "thumbnail": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150&h=150&fit=crop"
    },
    {
      "id": "9",
      "name": "Financial_Report.pdf",
      "type": "pdf",
      "size": "5.1 MB",
      "dateModified": "2024-01-07",
      "dateCreated": "2024-01-05",
      "itemsCount": null,
      "color": "#DC2626",
      "isStarred": false,
      "isShared": true,
      "owner": "Scarlet Doe",
      "permissions": "edit"
    },
    {
      "id": "10",
      "name": "Presentation.pptx",
      "type": "powerpoint",
      "size": "8.7 MB",
      "dateModified": "2024-01-06",
      "dateCreated": "2024-01-04",
      "itemsCount": null,
      "color": "#EA580C",
      "isStarred": true,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "11",
      "name": "Scripts",
      "type": "folder",
      "size": null,
      "dateModified": "2024-01-05",
      "dateCreated": "2024-01-01",
      "itemsCount": 12,
      "color": "#0891B2",
      "isStarred": false,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    },
    {
      "id": "12",
      "name": "Config.json",
      "type": "json",
      "size": "4 KB",
      "dateModified": "2024-01-04",
      "dateCreated": "2024-01-01",
      "itemsCount": null,
      "color": "#EAB308",
      "isStarred": false,
      "isShared": false,
      "owner": "Scarlet Doe",
      "permissions": "owner"
    }
  ],
  "recentFiles": [
    {
      "id": "2",
      "lastAccessed": "2024-01-15"
    },
    {
      "id": "4",
      "lastAccessed": "2024-01-14"
    },
    {
      "id": "5",
      "lastAccessed": "2024-01-13"
    }
  ],
  "starredFiles": [
    {
      "id": "2"
    },
    {
      "id": "4"
    },
    {
      "id": "7"
    },
    {
      "id": "10"
    }
  ]
};

const DashboardPage: React.FC = () => {
  const [data, setData] = useState<FileData>(mockData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  // Handle search from navbar
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Handle file opening
  const handleFileOpen = (file: FileItem) => {
    console.log('Opening file:', file.name);
    // You can add navigation logic here
    // if (file.type === 'folder') {
    //   // Navigate to folder contents
    //   alert(`Opening folder: ${file.name}`);
    // } else {
    //   // Open file in appropriate viewer
    //   alert(`Opening file: ${file.name}`);
    // }
  };

  // Handle file selection
  const handleFileSelect = (fileIds: string[]) => {
    alert('file selected');
    setSelectedFiles(fileIds);
  };

  // Handle share action
  const handleShare = () => {
    alert('Share functionality would open here');
  };

  // Handle upgrade action
  const handleUpgrade = () => {
    alert('Upgrade plan functionality would open here');
  };

  // Load data (in real app, this would be from API or JSON file)
  useEffect(() => {
    // In a real application, you might load data from:
    // 1. API endpoint: fetch('/api/files')
    // 2. JSON file: import('./data.json')
    // 3. Database query
    
    // For now, we're using the mock data
    setData(mockData);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <Navbar
        onSearch={handleSearch}
        onShare={handleShare}
        onUpgrade={handleUpgrade}
        userName="Scarlet Doe"
      />

      {/* Main Dashboard */}
      <TeamCollabModal
      title="Team collaboration"
      description="Invite your team and collab efficiently"
      features={["Invite members", "Manage roles", "Control permissions"]}
      imageSrc="/images/team-colloboration-bg.svg"
      primaryAction={{ label: "Get started", href: "/get-started" }}
      secondaryAction={{ label: "Not now" }}
    />
      <main>
        <Dashboard
          initialData={data}
          searchQuery={searchQuery}
          onFileOpen={handleFileOpen}
          onFileSelect={handleFileSelect}
        />
      </main>

       
    </div>
  );
};

export default DashboardPage;
